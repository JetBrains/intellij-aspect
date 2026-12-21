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

# Xcode placeholders of Apple toolchains and the variable of the resolved Xcode environment they are replaced with
_XCODE_PLACEHOLDERS = {
    "__BAZEL_XCODE_DEVELOPER_DIR__": "DEVELOPER_DIR",
    "__BAZEL_XCODE_SDKROOT__": "SDKROOT",
}

# Fills in the paths only known during execution: the execution root and, for Apple toolchains,
# the Xcode paths. Arguments are the template, the output and pairs of a toolchain index and the
# file with the Xcode environment resolved for that toolchain (see intellij_actions.expand_env).
_EXPAND_COMMAND = """set -eu
template="$1"
output="$2"
shift 2

script="$(mktemp)"
trap 'rm -f "$script"' EXIT

printf 's|%%s|%%s|g\\n' "%s" "$PWD" "__BAZEL_EXECUTION_ROOT__" "$PWD" > "$script"

while [ $# -gt 0 ]; do
  index="$1"
  file="$2"
  shift 2

  # the file holds <name>=<value> entries, each terminated by a null character
  tr '\\000' '\\n' < "$file" | while IFS='=' read -r name value; do
    printf 's|__BAZEL_XCODE_%%s_%%s__|%%s|g\\n' "$name" "$index" "$value"
  done >> "$script"
done

sed -f "$script" "$template" > "$output"
""" % EXECROOT_PLACEHOLDER

def _with_xcode_index(entry, index):
    """Makes the Xcode placeholders of the entry specific to the toolchain with the given index."""
    arguments = []
    for argument in entry.arguments:
        for placeholder, name in _XCODE_PLACEHOLDERS.items():
            argument = argument.replace(placeholder, "__BAZEL_XCODE_%s_%d__" % (name, index))
        arguments.append(argument)

    return struct(directory = entry.directory, file = entry.file, arguments = arguments)

def _compile_commands_impl(ctx):
    entries = []

    # the resolved Xcode environments of the toolchains used by deps, deps can resolve different toolchains
    xcode_infos = []

    for dep in ctx.attr.deps:
        result = intellij_module.lookup_target(dep, intellij_provider.CompileCommandsInfo)
        if not result or not result.entries:
            continue

        if not result.xcode_info:
            entries.extend(result.entries)
            continue

        if result.xcode_info not in xcode_infos:
            xcode_infos.append(result.xcode_info)

        index = xcode_infos.index(result.xcode_info)
        entries.extend([_with_xcode_index(it, index) for it in result.entries])

    database_template = ctx.actions.declare_file(ctx.label.name + ".compile_commands.json.tpl")
    ctx.actions.write(database_template, json.encode_indent(entries) + "\n")

    # clangd looks for the database in the directories above a source file, with the workspace mapped
    # to the bin directory (--path-mappings) this is the directory of the package's sources
    database = ctx.actions.declare_file("compile_commands.json")

    args = ctx.actions.args()
    args.add(database_template)
    args.add(database)
    for index, xcode_info in enumerate(xcode_infos):
        args.add(str(index))
        args.add(xcode_info)

    ctx.actions.run_shell(
        inputs = [database_template] + xcode_infos,
        outputs = [database],
        command = _EXPAND_COMMAND,
        arguments = [args],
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
