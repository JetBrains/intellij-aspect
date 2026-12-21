# Copyright 2026 JetBrains s.r.o.
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#    http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.

load("//testing/rules:defs.bzl", "test_fixture")

def clangd_fixture(name, **kwargs):
    """Creates a test fixture with the compile_commands.json files of the project and what clangd reports for them.

    Builds the targets of the project, typically compile_commands rules, with the BCR deployment
    and stores all compile_commands.json files. Afterwards, opens all C and C++ files of the
    project with clangd, with the workspace mapped to the bin directory, and stores the command
    and the diagnostics clangd reports for every file. Access the result with the ClangdFixture
    JUnit rule.

    clangd is only available on macOS and Linux (x86_64), on other hosts no file is opened.

    Args:
        name: Name of the fixture target.
        **kwargs: Arguments of test_fixture, except for the rule sets and deployment modes.
    """
    test_fixture(
        name = name,
        rule_sets = ["cc"],
        materialized = False,
        builder = Label(":builder_bin"),
        # the compile_commands rule requires a POSIX shell
        target_compatible_with = select({
            "@platforms//os:windows": ["@platforms//:incompatible"],
            "//conditions:default": [],
        }),
        **kwargs,
    )
