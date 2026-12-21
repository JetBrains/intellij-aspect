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

load("@rules_cc//cc:find_cc_toolchain.bzl", "CC_TOOLCHAIN_TYPE")
load("//common:common.bzl", "intellij_common")
load("//common:provider.bzl", "intellij_provider")
load(":module.bzl", "intellij_module")

# replaced with the absolute execution root when the compile commands are written, see //tools/ccdb:defs.bzl
EXECROOT_PLACEHOLDER = "{EXECROOT}"

CPP_EXTENSIONS = ["cc", "cpp", "cxx", "c++", "C"]
C_EXTENSIONS = ["c"]

def _entry(ctx, info, toolchain, file):
    """Creates the compile command entry for a single source file."""
    is_cpp = file.extension in CPP_EXTENSIONS

    rule_context = info.rule_context
    compilation_context = info.compilation_context

    if is_cpp:
        arguments = [toolchain.cpp_compiler] + toolchain.cpp_option
    else:
        arguments = [toolchain.c_compiler] + toolchain.c_option

    sysroot = getattr(toolchain, "sysroot", None)
    if sysroot:
        arguments.append("--sysroot=%s" % sysroot)

    # clangd is usually configured to map the workspace to the bin directory, where the main file's directory
    # lacks the sources, this keeps includes relative to the main file working (always searched first by clang)
    if file.dirname:
        arguments.append("-iquote%s" % file.dirname)

    # the info structs are trimmed, empty fields are absent
    arguments.extend(getattr(rule_context, "copts", []))
    arguments.extend(getattr(rule_context, "cxxopts" if is_cpp else "conlyopts", []))
    arguments.extend(["-D%s" % it for it in getattr(compilation_context, "defines", [])])
    arguments.extend(["-I%s" % it for it in getattr(compilation_context, "includes", [])])
    arguments.extend(["-iquote%s" % it for it in getattr(compilation_context, "quote_includes", [])])
    arguments.extend(["-isystem%s" % it for it in getattr(compilation_context, "system_includes", [])])
    arguments.extend(["-c", file.path])

    # clangd is configured to map the workspace to the bin directory, list sources by their mapped path to get an
    # exact match, the compile command still refers to the actual source
    path = "%s/%s" % (ctx.bin_dir.path, file.path) if file.is_source else file.path

    return struct(
        directory = EXECROOT_PLACEHOLDER,
        file = path,
        arguments = arguments,
    )

def _find_toolchain(ctx):
    """Returns the toolchain info and the Xcode info file forwarded by the resolved cc toolchain, or None."""

    # toolchains are only visited through toolchains_aspects on recent Bazel versions,
    # older versions reach the toolchain through the implicit _cc_toolchain attribute
    candidates = [intellij_common.attr_as_target(ctx, "_cc_toolchain")]

    # toolchains attribute only available in Bazel 8+
    toolchains = getattr(ctx.rule, "toolchains", None)
    if toolchains and CC_TOOLCHAIN_TYPE in toolchains:
        candidates.insert(0, toolchains[CC_TOOLCHAIN_TYPE])

    for candidate in candidates:
        if not candidate:
            continue

        result = intellij_module.lookup_target(candidate, intellij_provider.CompileCommandsInfo)
        if result and result.toolchain:
            return result

    return None

def _implementation(target, ctx, attr):
    # on the toolchain, forward the toolchain info so cc targets can look it up
    toolchain_result = intellij_module.lookup_self(attr, intellij_provider.CcToolchainInfo)
    if toolchain_result:
        return intellij_module.result(
            None,
            cross_target_internal_value = struct(
                toolchain = toolchain_result.value,
                # file with the Xcode environment resolved during execution, None for non-Apple toolchains
                xcode_info = getattr(toolchain_result.internal_value, "xcode_info", None),
                entries = [],
            ),
        )

    info_result = intellij_module.lookup_self(attr, intellij_provider.CcInfo)
    if not info_result:
        return None

    toolchain_forward = _find_toolchain(ctx)
    if not toolchain_forward:
        return None

    toolchain = toolchain_forward.toolchain

    entries = [
        _entry(ctx, info_result.value, toolchain, file)
        for src in intellij_common.srcs_sources_as_label_list(ctx)
        for file in src.files.to_list()
        if file.extension in CPP_EXTENSIONS + C_EXTENSIONS
    ]

    if not entries:
        return None

    return intellij_module.result(
        None,
        cross_target_internal_value = struct(
            toolchain = None,
            entries = entries,
            xcode_info = toolchain_forward.xcode_info,
        ),
    )

_aspect = intellij_module.aspect(
    provider = intellij_provider.CompileCommandsInfo,
    implementation = _implementation,
)

module = intellij_module.define(
    file = "compile_commands_info",
    aspect = _aspect,
    toolchains = [CC_TOOLCHAIN_TYPE],
    rulesets = ["CC"],
)
