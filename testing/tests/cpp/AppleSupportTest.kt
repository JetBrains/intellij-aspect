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

package com.intellij.aspect.testing.tests.cpp

import com.google.common.truth.Truth.assertThat
import com.google.common.truth.Truth.assertWithMessage
import com.google.devtools.intellij.ideinfo.IntellijIdeInfo.*
import com.intellij.aspect.lib.OutputGroups
import com.intellij.aspect.lib.readEnvFromFile
import com.intellij.aspect.testing.rules.fixture.AspectFixture
import com.intellij.aspect.testing.rules.utils.assertThatOutputGroup
import com.intellij.aspect.testing.rules.utils.findGeneratedFile
import com.intellij.aspect.testing.rules.utils.findToolchain
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.junit.runners.JUnit4

@RunWith(JUnit4::class)
class AppleSupportTest {

  @Rule
  @JvmField
  val aspect = AspectFixture()

  private val target: TargetIdeInfo
    get() = aspect.findToolchain("//:main", TargetIdeInfo.C_TOOLCHAIN_IDE_INFO_FIELD_NUMBER)

  @Test
  fun testUsesRulesBasedToolchain() {
    when {
      aspect.bazelVersion(min = 9) -> assertThat(target.key.label).startsWith("@@apple_support+//")
      aspect.bazelVersion(min = 8, max = 8) -> assertThat(target.key.label).startsWith("@@rules_cc+//")
      aspect.bazelVersion(min = 7, max = 7) -> assertThat(target.key.label).startsWith("@@bazel_tools//")
      else -> assertWithMessage("unexpected Bazel version").fail()
    }
  }

  @Test
  fun testHasXcodeInfo() {
    val info = target.cToolchainIdeInfo
    assertThat(info.hasXcodeInfo()).isTrue()
    assertThat(info.xcodeInfo.relativePath).contains("toolchain.intellij-generated-")
  }

  @Test
  fun testXcodeInfoInBuildOutputGroup() {
    val build = aspect.findOutputGroup(OutputGroups.BUILD)
    assertThatOutputGroup(build).containsFile(target.cToolchainIdeInfo.xcodeInfo.relativePath)
  }

  @Test
  fun testCompilersInBuildOutputGroup() {
    val info = target.cToolchainIdeInfo
    val build = aspect.findOutputGroup(OutputGroups.BUILD)
    assertThatOutputGroup(build).containsFile(info.cCompiler.substringAfterLast('/'))
    assertThatOutputGroup(build).containsFile(info.cppCompiler.substringAfterLast('/'))
  }

  @Test
  fun testXcodeInfoIsResolved() {
    val env = readEnvFromFile(aspect.findGeneratedFile(target.cToolchainIdeInfo.xcodeInfo))!!
    assertThat(env.values.none { it.contains("__BAZEL_XCODE_") }).isTrue()
    assertThat(env["DEVELOPER_DIR"]).startsWith("/")
    assertThat(env["SDKROOT"]).startsWith("/")

    // the versions are only known if Xcode is installed, the command line tools are not enough
    assertThat(env.containsKey("XCODE_VERSION_OVERRIDE")).isEqualTo(env.containsKey("APPLE_SDK_VERSION_OVERRIDE"))
  }

  @Test
  fun testHasPlaceholdersInOptions() {
    val info = target.cToolchainIdeInfo
    assertThat(info.cOptionList.any { it.contains("__BAZEL_XCODE_SDKROOT__") }).isTrue()
    assertThat(info.cppOptionList.any { it.contains("__BAZEL_XCODE_SDKROOT__") }).isTrue()
  }
}
