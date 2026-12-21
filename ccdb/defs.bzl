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

"""Package-local compilation databases for clangd."""

load("//common:provider.bzl", "intellij_provider")
load("//intellij:aspect.bzl", "intellij_configure_aspect")
load("//modules:cc_info.bzl", cc_info = "module")
load("//modules:cc_toolchain_info.bzl", cc_toolchain_info = "module")
load("//modules:compile_commands_info.bzl", "EXECROOT_PLACEHOLDER", compile_commands_info = "module")
load("//modules:module.bzl", "intellij_module")

# Only visits the listed targets and their cc toolchain. The compilation context of a target
# already carries the flags of its transitive dependencies, and clangd uses the closest
# compile_commands.json, so sources in other packages are covered by their own database.
_aspect = intellij_configure_aspect(
    modules = [cc_info, cc_toolchain_info, compile_commands_info],
    container = Label("//:module_container"),
    attr_aspects = ["_cc_toolchain"],
)

# Fills in the paths only known during execution: the execution root and, for Apple toolchains,
# the Xcode paths. The action runs with the environment of the toolchain, which makes Bazel
# resolve DEVELOPER_DIR and SDKROOT (see intellij_actions.expand_env).
_EXPAND_COMMAND = """set -eu
sed \\
  -e "s|%s|$PWD|g" \\
  -e "s|__BAZEL_EXECUTION_ROOT__|$PWD|g" \\
  -e "s|__BAZEL_XCODE_DEVELOPER_DIR__|${DEVELOPER_DIR:-__BAZEL_XCODE_DEVELOPER_DIR__}|g" \\
  -e "s|__BAZEL_XCODE_SDKROOT__|${SDKROOT:-__BAZEL_XCODE_SDKROOT__}|g" \\
  "$1" > "$2"
""" % EXECROOT_PLACEHOLDER

def _compile_commands_impl(ctx):
    entries = []
    environment = None

    for dep in ctx.attr.deps:
        result = intellij_module.lookup_target(dep, intellij_provider.CompileCommandsInfo)
        if not result or not result.entries:
            continue

        entries.extend(result.entries)

        # all deps are built in the configuration of this rule and resolve the same cc toolchain
        if environment == None:
            environment = result.environment

    database_template = ctx.actions.declare_file(ctx.label.name + ".compile_commands.json.tpl")
    ctx.actions.write(database_template, json.encode_indent(entries) + "\n")

    # clangd looks for the database in the directories above a source file, with the workspace mapped
    # to the bin directory (--path-mappings) this is the directory of the package's sources
    database = ctx.actions.declare_file("compile_commands.json")

    ctx.actions.run_shell(
        inputs = [database_template],
        outputs = [database],
        command = _EXPAND_COMMAND,
        arguments = [database_template.path, database.path],
        env = environment or {},
        mnemonic = "IntelliJCompileCommands",
        progress_message = "Writing compile commands for %{label}",
        # the action has to run in the execution root of this machine, the result must not be shared
        execution_requirements = {
            "local": "",
            "no-cache": "",
            "no-remote": "",
        },
    )

    return [DefaultInfo(files = depset([database]))]

compile_commands = rule(
    implementation = _compile_commands_impl,
    doc = """Writes the compile_commands.json of a package for clangd.

The database contains an entry for every C and C++ source of `deps`, with the
paths of this machine. Define at most one per package and list the targets of
the package, private targets included. The database is written to the bin
directory of the package, clangd finds it if the workspace is mapped to the bin
directory with `--path-mappings=<workspace>=<bazel-bin>`.
""",
    attrs = {
        "deps": attr.label_list(
            mandatory = True,
            aspects = [_aspect],
            doc = "targets whose sources are added to the database",
        ),
    },
)
