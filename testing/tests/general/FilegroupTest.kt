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
package com.intellij.aspect.testing.tests.general

import com.google.common.truth.Truth.assertThat
import com.google.devtools.intellij.ideinfo.IntellijIdeInfo.Dependency.DependencyType
import com.intellij.aspect.lib.OutputGroups
import com.intellij.aspect.testing.rules.fixture.AspectFixture
import com.intellij.aspect.testing.rules.utils.assertThatDeps
import com.intellij.aspect.testing.rules.utils.assertThatOutputGroup
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.junit.runners.JUnit4

@RunWith(JUnit4::class)
class FilegroupTest {

  @Rule
  @JvmField
  val aspect = AspectFixture()

  @Test
  fun testSrcsAreNotSources() {
    val target = aspect.findTarget("//:app_config")
    assertThat(target.kind).isEqualTo("filegroup")
    assertThat(target.srcsList).isEmpty()
  }

  @Test
  fun testSrcsOfOtherRulesAreSources() {
    val target = aspect.findTarget("//:tool")
    assertThat(target.srcsList.map { it.relativePath }).containsExactly("generated.txt")
  }

  @Test
  fun testFileGroupsNotRunable() {
    val empty = aspect.findTarget("//:empty")
    val one = aspect.findTarget("//:one")
    val two = aspect.findTarget("//:two")
    val groups = aspect.findTarget("//:groups")

    assertThat(empty.hasExecutableInfo()).isFalse()
    assertThat(one.hasExecutableInfo()).isFalse()
    assertThat(two.hasExecutableInfo()).isFalse()
    assertThat(groups.hasExecutableInfo()).isFalse()
  }

  @Test
  fun testFileGroupsReportDependencies() {
    val groups = aspect.findTarget("//:groups")
    assertThatDeps(groups.depsList).withType(DependencyType.EXPORTED_COMPILE_TIME).labels().contains("//:empty")
    assertThatDeps(groups.depsList).withType(DependencyType.EXPORTED_COMPILE_TIME).labels().contains("//:one")
    assertThatDeps(groups.depsList).withType(DependencyType.EXPORTED_COMPILE_TIME).labels().contains("//:two")

    val two = aspect.findTarget("//:two")
    assertThatDeps(two.depsList).withType(DependencyType.EXPORTED_COMPILE_TIME).labels().contains("//:file1")
    assertThatDeps(two.depsList).withType(DependencyType.EXPORTED_COMPILE_TIME).labels().contains("//:file2")
  }

  @Test
  fun testBuildOutput() {
    val buildFiles = aspect.findOutputGroup(OutputGroups.BUILD)
    // generated direct source file is built
    assertThatOutputGroup(buildFiles).containsFile("generated.txt")
    // generated indirect source file is built
    assertThatOutputGroup(buildFiles).containsFile("indirect_src.txt")
    // pure filegroup artifacts are not built
    assertThatOutputGroup(buildFiles).doesNotContainFile("app.dist/app.jar")
    assertThatOutputGroup(buildFiles).doesNotContainFile("app.config")
    // nor are artifacts in nested filegroups
    assertThatOutputGroup(buildFiles).doesNotContainFile("file1.txt")
    assertThatOutputGroup(buildFiles).doesNotContainFile("file2.txt")
  }
}
