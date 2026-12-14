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
package com.intellij.aspect.testing.tests.sdk

import com.google.common.truth.Truth.assertThat
import com.google.devtools.build.runfiles.Runfiles
import org.junit.Test
import org.junit.runner.RunWith
import org.junit.runners.JUnit4
import java.util.zip.ZipFile

private val RUNFILES = Runfiles.preload()

@RunWith(JUnit4::class)
class ResourceJarTest {

  private fun entries(env: String): List<String> {
    val jar = RUNFILES.unmapped().rlocation(requireNotNull(System.getenv(env)))
    return ZipFile(jar).use { zip -> zip.entries().toList().map { it.name } }
  }

  @Test
  fun testMainRepositoryFileIsAtRelativePath() {
    assertThat(entries("SDK_RESOURCE_JAR")).contains("archive_ide.zip")
  }

  @Test
  fun testExternalGeneratedFileIsRelativeToItsRepository() {
    // when the sdk is used as a dependency, archive_ide.zip is a generated file of an external
    // repository as well and has to end up at the root of the jar
    assertThat(entries("EXTERNAL_RESOURCE_JAR"))
      .containsExactly("src/google/protobuf/descriptor_proto-descriptor-set.proto.bin")
  }
}
