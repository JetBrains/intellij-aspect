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

import com.google.devtools.build.runfiles.Runfiles
import com.google.protobuf.ByteString
import com.intellij.aspect.private.lib.utils.build
import com.intellij.aspect.private.lib.utils.unzip
import com.intellij.aspect.testing.rules.clangd.ClangdProto.ClangdTestFixture
import com.intellij.aspect.testing.rules.fixture.FixtureProto.AspectDeployment
import com.intellij.aspect.testing.rules.worker.deployBcrAspect
import com.intellij.aspect.testing.rules.worker.worker
import com.intellij.aspect.testing.rules.worker.writeModules
import java.nio.file.Files
import java.nio.file.Path

/**
 * Returns the clangd binary shipped in the runfiles of this worker, null if there is no clangd release for the host.
 */
private fun findClangd(): Path? {
  val location = Runfiles.preload().withSourceRepository("").rlocation("clangd/bin/clangd") ?: return null
  val path = Path.of(location).toAbsolutePath()

  return if (Files.isExecutable(path)) path else null
}

/**
 * Builds the targets of the project with the BCR deployment of the aspect, captures all compile_commands.json files
 * and opens all C and C++ files of the project with clangd to collect their diagnostics.
 */
fun main(args: Array<String>) {
  val clangd = findClangd()

  worker(args) { input ->
    require(input.config.aspectDeployment == AspectDeployment.BCR) {
      "the compile_commands rule is only shipped with the BCR module"
    }

    unzip(Path.of(input.projectArchive), projectDirectory)
    writeModules(input.config.modulesList, deployBcrAspect(input.aspectBcrArchive))

    val files = build(
      targets = input.targetsList,
      profile = Path.of(input.outputProfile),
      execLog = Path.of(input.outputExecLog),
      flags = input.extraFlagsList,
    )

    val databases = files.values.flatten().filter { it.fileName.toString() == "compile_commands.json" }.toSet()
    require(databases.isNotEmpty()) { "no compile_commands.json was built" }

    val fixture = ClangdTestFixture.newBuilder().apply {
      config = input.config

      for (database in databases) {
        putDatabases(relativeToOutputBase(database), ByteString.copyFrom(Files.readAllBytes(database)))
      }

      if (clangd != null) {
        addAllFiles(
          probeClangd(
            clangd = clangd,
            workspace = projectDirectory,
            binDirectory = binDirectoryOf(databases.first()),
            files = findSourceFiles(projectDirectory),
          ),
        )
      }
    }

    Files.newOutputStream(Path.of(input.outputProto)).use { fixture.build().writeTo(it) }
  }
}
