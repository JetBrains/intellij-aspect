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

_IntelliJInfo = provider(
    doc = "Aggregation provider for IntelliJ aspect outputs and dependency edges.",
    fields = {
        "key": "TargetKey - The key to uniquly identify this target taking the configuration and all aspect ids into considadrtion.",
        "outputs": "dict[str, depset[File]|None] - Output groups emitted by this target (e.g., intellij-info).",
        "dependencies": "dict[int, depset[IntellijInfo]|None] - Direct dependencies grouped by dependency type (see intellij_deps constants).",
        "internal_results": "dict[Provider, struct]|None - Cross-target internal results of modules executed on this target (for performance reasons not all results can be retained).",
    },
)

def _create_module_provider():
    return provider(
        doc = "A provider describing an IntelliJ aspect module.",
        fields = {
            "field": "str|None - Field of intellij-info.txt the value is written to. None for modules that only feed other modules.",
            "func": "function - func(target, ctx, attrs) -> struct|None, called for every visited target.",
        },
    )

_IntelliJRunInfo = _create_module_provider()
_IntelliJTestInfo = _create_module_provider()
_IntelliJExtraRulesInfo = _create_module_provider()
_IntelliJCcInfo = _create_module_provider()
_IntelliJCcDebugInfo = _create_module_provider()
_IntelliJCompileCommandsInfo = _create_module_provider()
_IntellijForeignCcInfo = _create_module_provider()
_IntelliJCcToolchainInfo = _create_module_provider()
_IntelliJJavaInfo = _create_module_provider()
_IntelliJJavaToolchainInfo = _create_module_provider()
_IntelliJJavaCommonInfo = _create_module_provider()
_IntelliJJvmInfo = _create_module_provider()
_IntelliJKotlinInfo = _create_module_provider()
_IntelliJScalaInfo = _create_module_provider()
_IntelliJGoInfo = _create_module_provider()
_IntelliJGoDebugInfo = _create_module_provider()
_IntelliJPyInfo = _create_module_provider()  # used by CLwB
_IntelliJPythonInfo = _create_module_provider()  # used by the JB plugin
_IntelliJLegacyRulesProtoInfo = _create_module_provider()  # used for legacy rules_proto
_IntelliJProtobufInfo = _create_module_provider()  # used for the current protobuf rules
_IntelliJProtoInfo = _create_module_provider()  # used to consolidated protobuf information
_IntelliJPlatformInfo = _create_module_provider()

# all providers in the order they should be executed, i.e. dependencies need to be listed before dependeants
_ORDERED = [
    _IntelliJProtobufInfo,
    _IntelliJLegacyRulesProtoInfo,
    _IntelliJProtoInfo,
    _IntelliJRunInfo,
    _IntelliJTestInfo,
    _IntelliJExtraRulesInfo,
    _IntelliJCcToolchainInfo,
    _IntelliJCcInfo,
    _IntelliJCcDebugInfo,
    _IntelliJCompileCommandsInfo,
    _IntellijForeignCcInfo,
    _IntelliJJavaToolchainInfo,
    _IntelliJJavaInfo,
    _IntelliJKotlinInfo,
    _IntelliJScalaInfo,
    _IntelliJJavaCommonInfo,
    _IntelliJJvmInfo,
    _IntelliJGoInfo,
    _IntelliJGoDebugInfo,
    _IntelliJPyInfo,
    _IntelliJPythonInfo,
    _IntelliJPlatformInfo,
]

# Modules implying that jvm_info should run on the respective targets to obtain
# additional information from rule attributes that are common to more than one JVM language.
# Also used by java_common to collect information contributed to by more than one provider.
_JVM = [
    _IntelliJJavaInfo,
    _IntelliJKotlinInfo,
    _IntelliJScalaInfo,
]

intellij_provider = struct(
    IntelliJInfo = _IntelliJInfo,
    RunInfo = _IntelliJRunInfo,
    TestInfo = _IntelliJTestInfo,
    ExtraRulesInfo = _IntelliJExtraRulesInfo,
    CcInfo = _IntelliJCcInfo,
    CcDebugInfo = _IntelliJCcDebugInfo,
    CompileCommandsInfo = _IntelliJCompileCommandsInfo,
    ForeignCcInfo = _IntellijForeignCcInfo,
    CcToolchainInfo = _IntelliJCcToolchainInfo,
    JavaInfo = _IntelliJJavaInfo,
    JavaToolchainInfo = _IntelliJJavaToolchainInfo,
    JavaCommonInfo = _IntelliJJavaCommonInfo,
    JvmInfo = _IntelliJJvmInfo,
    KotlinInfo = _IntelliJKotlinInfo,
    ScalaInfo = _IntelliJScalaInfo,
    GoInfo = _IntelliJGoInfo,
    GoDebugInfo = _IntelliJGoDebugInfo,
    PyInfo = _IntelliJPyInfo,
    PythonInfo = _IntelliJPythonInfo,
    LegacyRulesProtoInfo = _IntelliJLegacyRulesProtoInfo,
    ProtobufInfo = _IntelliJProtobufInfo,
    ProtoInfo = _IntelliJProtoInfo,
    PlatformInfo = _IntelliJPlatformInfo,
    ORDERED = _ORDERED,
    JVM = _JVM,
)
