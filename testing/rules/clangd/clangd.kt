/*
 * Copyright 2026 JetBrains s.r.o.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
package com.intellij.aspect.testing.rules.clangd

import com.fasterxml.jackson.databind.JsonNode
import com.fasterxml.jackson.databind.ObjectMapper
import com.intellij.aspect.testing.rules.clangd.ClangdProto.ClangdFile
import java.io.IOException
import java.io.InputStream
import java.io.OutputStream
import java.nio.charset.StandardCharsets
import java.nio.file.Files
import java.nio.file.Path
import java.util.concurrent.TimeUnit
import kotlin.io.path.extension

private val MAPPER = ObjectMapper()

private val SOURCE_EXTENSIONS = setOf("c", "cc", "cpp", "cxx", "h", "hh", "hpp")

private const val TIMEOUT_SECONDS = 120L

private val SEVERITIES = mapOf(1 to "error", 2 to "warning", 3 to "information", 4 to "hint")

// logged by clangd for every file it builds, followed by the working directory and the command line
private val BUILDING_FILE_REGEX = Regex(
  """ASTWorker building file (.+) version \d+ with command(?: inferred from (.+?))? *\n\[(.*)]\n(.*)""",
)

/**
 * Returns all C and C++ files of the project, relative to the project. Does not follow the
 * convenience symlinks into the output base.
 */
@Throws(IOException::class)
fun findSourceFiles(project: Path): List<String> {
  return Files.walk(project).use { stream ->
    stream
      .filter { Files.isRegularFile(it) && it.extension in SOURCE_EXTENSIONS }
      .map { project.relativize(it).toString() }
      .sorted()
      .toList()
  }
}

/**
 * Returns the bin directory a compile_commands.json was written to, assuming the
 * database is located at `<execroot>/bazel-out/<config>/bin/<package>/compile_commands.json`.
 */
fun binDirectoryOf(database: Path): Path {
  val index = (0 until database.nameCount).indexOfFirst { database.getName(it).toString() == "bazel-out" }
  require(index >= 0) { "database not in bazel-out: $database" }

  return database.root.resolve(database.subpath(0, index + 3))
}

/**
 * Opens all [files] of the [workspace] with clangd, mapping the workspace to the [binDirectory] like
 * a user would, and reports the command and the diagnostics clangd uses for every file.
 */
@Throws(IOException::class)
fun probeClangd(clangd: Path, workspace: Path, binDirectory: Path, files: List<String>): List<ClangdFile> {
  val process = ProcessBuilder(
    clangd.toAbsolutePath().toString(),
    "--log=info",
    "--background-index=false",
    "--path-mappings=$workspace=$binDirectory",
  ).start()

  // drain stderr concurrently, clangd blocks if the pipe is full
  val log = StringBuffer()
  val logReader = Thread { process.errorStream.bufferedReader().forEachLine { log.append(it).append('\n') } }
  logReader.start()

  val diagnostics = try {
    LspClient(process.inputStream, process.outputStream).use { it.openAll(workspace, files) }
  } finally {
    if (!process.waitFor(TIMEOUT_SECONDS, TimeUnit.SECONDS)) {
      process.destroyForcibly()
    }
    logReader.join(TimeUnit.SECONDS.toMillis(TIMEOUT_SECONDS))
  }

  val commands = BUILDING_FILE_REGEX.findAll(log).associateBy {
    binDirectory.relativize(Path.of(it.groupValues[1])).toString()
  }

  return files.map { file ->
    val builder = ClangdFile.newBuilder().setFile(file).addAllDiagnostics(diagnostics[file] ?: emptyList())

    commands[file]?.let { match ->
      builder.inferredFrom = match.groupValues[2]
      builder.directory = match.groupValues[3]
      builder.addAllArguments(splitCommandLine(match.groupValues[4]))
    }

    builder.build()
  }
}

/**
 * Splits a command line as printed by clangd: arguments are separated by spaces and quoted
 * if required, with quotes and backslashes escaped.
 */
fun splitCommandLine(line: String): List<String> {
  val arguments = mutableListOf<String>()
  val current = StringBuilder()
  var quoted = false
  var pending = false

  var i = 0
  while (i < line.length) {
    val char = line[i]
    when {
      char == '\\' && quoted && i + 1 < line.length -> current.append(line[++i])

      char == '"' -> {
        quoted = !quoted
        pending = true
      }

      char == ' ' && !quoted -> {
        if (pending || current.isNotEmpty()) arguments.add(current.toString())
        current.clear()
        pending = false
      }

      else -> current.append(char)
    }
    i++
  }

  if (pending || current.isNotEmpty()) arguments.add(current.toString())
  return arguments
}

/**
 * Minimal blocking LSP client, only supports what is required to open files and to wait for their diagnostics.
 */
private class LspClient(private val input: InputStream, private val output: OutputStream) : AutoCloseable {

  private var nextId = 1

  fun openAll(workspace: Path, files: List<String>): Map<String, List<String>> {
    request(
      "initialize",
      mapOf(
        "processId" to null, "rootUri" to uri(workspace),
        "capabilities" to emptyMap<String, Any>(),
      ),
    )
    notify("initialized", emptyMap<String, Any>())

    val pending = files.associateBy { uri(workspace.resolve(it)) }.toMutableMap()
    for ((uri, file) in pending) {
      val document = mapOf(
        "uri" to uri,
        "languageId" to if (file.endsWith(".c")) "c" else "cpp",
        "version" to 1,
        "text" to Files.readString(workspace.resolve(file)),
      )
      notify("textDocument/didOpen", mapOf("textDocument" to document))
    }

    val result = mutableMapOf<String, List<String>>()
    while (pending.isNotEmpty()) {
      val message = read()
      if (message.path("method").asText() != "textDocument/publishDiagnostics") continue

      val params = message.path("params")
      val file = pending.remove(params.path("uri").asText()) ?: continue

      result[file] = params.path("diagnostics").map { diagnostic ->
        val severity = SEVERITIES[diagnostic.path("severity").asInt()] ?: "unknown"
        "$severity: ${diagnostic.path("message").asText()}"
      }
    }

    request("shutdown", null)
    notify("exit", null)

    return result
  }

  private fun request(method: String, params: Any?) {
    val id = nextId++
    write(mapOf("jsonrpc" to "2.0", "id" to id, "method" to method, "params" to params))

    while (true) {
      val message = read()
      if (message.path("id").asInt(-1) != id) continue
      if (message.has("error")) throw IOException("clangd failed $method: ${message.get("error")}")
      return
    }
  }

  private fun notify(method: String, params: Any?) {
    write(mapOf("jsonrpc" to "2.0", "method" to method, "params" to params))
  }

  private fun write(message: Map<String, Any?>) {
    val body = MAPPER.writeValueAsBytes(message)
    output.write("Content-Length: ${body.size}\r\n\r\n".toByteArray(StandardCharsets.US_ASCII))
    output.write(body)
    output.flush()
  }

  private fun read(): JsonNode {
    var length = -1
    while (true) {
      val line = readHeaderLine() ?: throw IOException("clangd closed the connection")
      if (line.isEmpty()) break
      if (line.startsWith("Content-Length:", ignoreCase = true)) {
        length = line.substringAfter(':').trim().toInt()
      }
    }

    check(length >= 0) { "message without Content-Length" }
    return MAPPER.readTree(input.readNBytes(length))
  }

  private fun readHeaderLine(): String? {
    val line = StringBuilder()
    while (true) {
      val byte = input.read()
      if (byte < 0) return null
      if (byte == '\n'.code) return line.toString().trimEnd('\r')
      line.append(byte.toChar())
    }
  }

  private fun uri(path: Path): String = path.toUri().toString()

  override fun close() {
    output.close()
  }
}
