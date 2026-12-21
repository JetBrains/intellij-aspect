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

import com.google.common.truth.Truth.assertWithMessage
import com.google.devtools.build.runfiles.Runfiles
import com.intellij.aspect.testing.rules.clangd.ClangdProto.ClangdFile
import com.intellij.aspect.testing.rules.clangd.ClangdProto.ClangdTestFixture
import org.junit.AssumptionViolatedException
import org.junit.rules.ExternalResource
import org.junit.runner.Description
import org.junit.runners.model.Statement
import java.io.FileInputStream

private val RUNFILES = Runfiles.preload()

/**
 * JUnit resource for loading and accessing clangd test fixtures, see //testing/rules/clangd:defs.bzl.
 * Runs the test once for every configuration of the fixture.
 */
class ClangdFixture : ExternalResource() {

  private lateinit var output: ClangdTestFixture

  override fun apply(base: Statement, description: Description): Statement {
    val files = System.getenv("ASPECT_FIXTURES").split(" ")

    return object : Statement() {
      override fun evaluate() {
        for (file in files) {
          output = FileInputStream(RUNFILES.unmapped().rlocation(file)).use(ClangdTestFixture::parseFrom)

          try {
            base.evaluate()
          } catch (e: AssertionError) {
            throw AssertionError("test failed in configuration: [${configString()}]", e)
          } catch (_: AssumptionViolatedException) {
            continue
          }
        }
      }
    }
  }

  /** Returns the content of the compile_commands.json whose path ends with [path]. */
  fun findDatabase(path: String): String {
    val databases = output.databasesMap.filterKeys { it.endsWith("/$path") }
    assertWithMessage("database not built: $path").that(databases).hasSize(1)

    return databases.values.first().toStringUtf8()
  }

  /** Returns what clangd reported for all C and C++ files of the project, empty if clangd is not available. */
  val files: List<ClangdFile>
    get() = output.filesList

  /** Returns what clangd reported for [file], relative to the project. */
  fun findFile(file: String): ClangdFile {
    val result = output.filesList.filter { it.file == file }
    assertWithMessage("file not opened with clangd: $file").that(result).hasSize(1)

    return result.first()
  }

  private fun configString(): String {
    val modules = output.config.modulesList.joinToString(", ") { "${it.name}:${it.version}" }
    return "bazel:${output.config.bazelVersion}, $modules"
  }
}
