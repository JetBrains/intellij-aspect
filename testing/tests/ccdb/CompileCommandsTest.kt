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
package com.intellij.aspect.testing.tests.ccdb

import com.fasterxml.jackson.databind.JsonNode
import com.fasterxml.jackson.databind.ObjectMapper
import com.google.common.truth.Truth.assertThat
import com.google.common.truth.Truth.assertWithMessage
import com.intellij.aspect.testing.rules.clangd.ClangdFixture
import org.junit.Assume.assumeTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.junit.runners.JUnit4
import java.nio.file.Path

@RunWith(JUnit4::class)
class CompileCommandsTest {

  @Rule
  @JvmField
  val fixture = ClangdFixture()

  private data class Entry(val directory: String, val file: String, val arguments: List<String>) {
    /** The source passed to the compiler. */
    val source: String get() = arguments[arguments.indexOf("-c") + 1]
  }

  private fun findDatabase(pkg: String): List<Entry> {
    val path = if (pkg.isEmpty()) "bin/compile_commands.json" else "bin/$pkg/compile_commands.json"
    val content = fixture.findDatabase(path)

    return ObjectMapper().readTree(content).map { node ->
      Entry(
        directory = node.get("directory").asText(),
        file = node.get("file").asText(),
        arguments = node.get("arguments").map(JsonNode::asText),
      )
    }
  }

  private fun findEntry(pkg: String, source: String): Entry {
    return findDatabase(pkg).single { it.source == source }
  }

  @Test
  fun testContainsSourcesOfThePackage() {
    assertThat(findDatabase("").map { it.source }).containsExactly("lib.c", "main.cc")
    assertThat(findDatabase("other").map { it.source }).containsExactly("other/other.cc")
  }

  @Test
  fun testFileIsMappedToBinDirectory() {
    // clangd maps the workspace to the bin directory, sources are listed by their mapped path
    for (entry in findDatabase("") + findDatabase("other")) {
      assertThat(entry.file).matches("bazel-out/[^/]+/bin/${Regex.escape(entry.source)}")
    }
  }

  @Test
  fun testDirectoryIsExecutionRoot() {
    for (entry in findDatabase("") + findDatabase("other")) {
      assertThat(Path.of(entry.directory).isAbsolute).isTrue()
      assertThat(entry.directory).endsWith("/execroot/_main")
    }
  }

  @Test
  fun testPlaceholdersAreExpanded() {
    for (entry in findDatabase("") + findDatabase("other")) {
      val command = (listOf(entry.directory) + entry.arguments).joinToString(" ")
      assertThat(command).doesNotContain("{EXECROOT}")
      assertThat(command).doesNotContain("__BAZEL_EXECUTION_ROOT__")
      assertThat(command).doesNotContain("__BAZEL_XCODE_")
    }
  }

  @Test
  fun testPrivateTarget() {
    val entry = findEntry("", "lib.c")
    assertThat(entry.arguments).containsAtLeast("-DLIB_COPT", "-DLOCAL_DEFINE").inOrder()
    assertThat(entry.arguments.takeLast(2)).containsExactly("-c", "lib.c").inOrder()
  }

  @Test
  fun testIncludesRelativeToSource() {
    // keeps includes relative to the source working if clangd maps the workspace to the bin directory
    assertThat(findEntry("other", "other/other.cc").arguments).contains("-iquoteother")
  }

  @Test
  fun testTransitiveFlags() {
    // the defines of dependencies are part of the compilation context
    val entry = findEntry("", "main.cc")
    assertThat(entry.arguments).contains("-DOTHER_DEFINE")
    assertThat(entry.arguments).doesNotContain("-DLOCAL_DEFINE")
  }

  @Test
  fun testClangdOpensAllFiles() {
    assumeTrue("clangd is not available on this host", fixture.files.isNotEmpty())

    assertThat(fixture.files.map { it.file })
      .containsExactly("lib.c", "lib.h", "main.cc", "other/other.cc", "other/other.h")
  }

  @Test
  fun testClangdReportsNoErrors() {
    assumeTrue("clangd is not available on this host", fixture.files.isNotEmpty())

    // the sources check with #error that they are compiled with their own command, a missing database,
    // a wrong command or an include that does not resolve shows up as an error
    for (file in fixture.files) {
      assertWithMessage("diagnostics of ${file.file}")
        .that(file.diagnosticsList.filter { it.startsWith("error:") })
        .isEmpty()
    }
  }
}
