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
    """Creates a test fixture with the compile_commands.json files of the project and what clangd reports for them."""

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
