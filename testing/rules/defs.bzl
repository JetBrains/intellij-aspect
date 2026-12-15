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

load("@rules_java//java:defs.bzl", "java_test")
load("@rules_kotlin//kotlin:jvm.bzl", "kt_jvm_library")
load(":bazel.bzl", _resolve_bazel_spec = "resolve")
load(":config.bzl", _test_matrix = "test_matrix", _test_matrix_suite = "test_matrix_suite")
load(":fixture.bzl", _test_fixture = "test_fixture")
load(":heap_analysis.bzl", _heap_analysis = "heap_analysis")
load(":module_dep.bzl", _bcr_flags = "bcr_flags", _test_module_dep = "test_module_dep")
load(":project.bzl", _project_archive = "project_archive")
load(":registry.bzl", _registry = "registry", _registry_module = "registry_module")

test_matrix = _test_matrix
test_matrix_suite = _test_matrix_suite
bcr_flags = _bcr_flags
registry_module = _registry_module
registry = _registry
heap_analysis = _heap_analysis

def test_module_deps(module_name, versions, **kwargs):
    """Declares Bazel module dependencies for use in test fixtures.

    Creates a test_module_dep target for each version with an auto-generated
    name derived from the module name and version (e.g., module_name="rules_cc",
    version="0.2.14" produces a target named ":rules_cc_0_2_14"). The generated
    target can then be referenced in the "modules" list of a test_fixture. The
    last specified version is aliased as latest.

    Args:
        module_name: The module name as used in bazel_dep().
        versions: List of version strings of the module.
        **kwargs: Additional arguments passed to each test_module_dep.
    """
    for version in versions:
        _test_module_dep(
            name = "%s_%s" % (module_name, version.replace(".", "_")),
            module_name = module_name,
            version = version,
            **kwargs,
        )

    native.alias(
        name = "%s_latest" % module_name,
        actual = "%s_%s" % (module_name, versions[-1].replace(".", "_")),
    )

def test_fixture(
        name,
        srcs,
        modules,
        rule_sets,
        targets,
        outputs = "info",
        bazel = None,
        builtin = False,
        materialized = True,
        bcr = True,
        strip_prefix = "",
        use_msys2 = False,
        drop_no_ide = False,
        extra_flags = [],
        **kwargs):
    """Creates a test fixture with the result of the IntelliJ aspect applied to the project.

    Packages a small Bazel project, builds it with the aspect across multiple
    configurations (Bazel versions, module versions, deployment modes), and collects
    the resulting .intellij-info.txt files for test validation.

    Args:
        name: Name of the fixture target.
        srcs: Source files for the test project. Typically uses glob(["project_name/**"]).
        bazel: Bazel version spec. Can be None (all versions), an int (e.g., 8),
            a string expression (e.g., ">=8", ">7", "<10"), or a list of version strings.
        modules: Label list of test_module_dep targets the fixture depends upon.
        rule_sets: List of rule sets for which to use the respective aspects.
        targets: List of targets to build in the test project.
        outputs: Which outputs to collect. "info" (the default) only requests the
            intellij-info output group, "build" also requests intellij-build and
            "capture" additionally stores the content of all generated files
            (`*.intellij-generated-*`) in the fixture.
            "cc_tools" requests the intellij-info and intellij-cc-tools output group.
            "debug" runs the cc debug aspect instead and requests intellij-info and intellij-debug.
        builtin: If True, also tests the builtin aspect deployment mode.
        bcr: If True (the default) also test the BCR deployment mode.
        strip_prefix: Optional. Prefix to strip from source file paths when creating
            the project archive. Defaults to the fixture name if not specified.
        use_msys2: If True, the BAZEL_SH environment variable is forwarded from the host
            to the nested Bazel invocations.
        drop_no_ide: If True, define the aspect to drop no-ide targets; disables BCR deployment.
        extra_flags: Additional flags passed to the Bazel build.

    Example:
        test_module_dep(name = "rules_cc", version = "0.2.14")

        test_fixture(
            name = "simple",
            srcs = glob(["simple/**"]),
            bazel = ">=8",
            modules = [":rules_cc"],
            rule_sets = [rule_sets.CC],
            targets = ["//:main"],
        )
    """
    bcr = bcr and (not drop_no_ide)
    bazel_versions = _resolve_bazel_spec(bazel)
    matrix_name = name + "_matrix"
    configs = []

    if materialized:
        _test_matrix(
            name = matrix_name + "_materialized",
            rule_sets = rule_sets,
            bazel = bazel_versions,
            modules = modules,
            aspect_deployment = "materialized",
            drop_no_ide = drop_no_ide,
            visibility = ["//visibility:private"],
            testonly = 1,
        )
        configs.append(matrix_name + "_materialized")

    if bcr:
        _test_matrix(
            name = matrix_name + "_bcr",
            rule_sets = rule_sets,
            bazel = bazel_versions,
            modules = modules,
            aspect_deployment = "bcr",
            drop_no_ide = drop_no_ide,
            visibility = ["//visibility:private"],
            testonly = 1,
        )
        configs.append(matrix_name + "_bcr")

    if builtin:
        _test_matrix(
            name = matrix_name + "_builtin",
            rule_sets = rule_sets,
            bazel = bazel_versions,
            modules = modules,
            aspect_deployment = "builtin",
            drop_no_ide = drop_no_ide,
            visibility = ["//visibility:private"],
            testonly = 1,
        )
        configs.append(matrix_name + "_builtin")

    _test_matrix_suite(
        name = matrix_name,
        deps = configs,
        visibility = ["//visibility:private"],
        testonly = 1,
    )

    _project_archive(
        name = name + "_project",
        srcs = srcs,
        visibility = ["//visibility:private"],
        strip_prefix = strip_prefix or name,
        testonly = 1,
    )

    _test_fixture(
        name = name,
        configs = [matrix_name],
        project = name + "_project",
        testonly = 1,
        targets = targets,
        outputs = outputs,
        use_msys2 = use_msys2,
        extra_flags = extra_flags,
        **kwargs,
    )

def _derive_test_class(test):
    """
    Derives the full test_class path from the current package and naming
    convention. All tests need to follow the test package naming convention.
    """

    class_name = test.removesuffix(".kt")
    relative_path = native.package_name().replace("/", ".")

    return "com.intellij.aspect.%s.%s" % (relative_path, class_name)

def test_runner(test, fixture = None, fixtures = None, deps = None, env = None, test_name = None, **kwargs):
    """
    Creates a test runner. Runs the test for iterations of the fixture. The
    fixture can be loaded and iterated in the test using the AspectFixture rule:

    @Rule
    @JvmField
    val aspect = AspectFixture()
    """
    all_fixtures = ([fixture] if fixture else []) + (fixtures or [])
    if not all_fixtures:
        fail("test_runner needs to specify at least one fixture through the attributes `fixture` and `fixtures`.")

    name = test_name or test.removesuffix(".kt")

    kt_jvm_library(
        name = name + "_lib",
        srcs = [test],
        deps = (deps or []) + [
            "//private/lib:platform",
            "//testing/rules/fixture:fixture_lib",
            "//testing/rules/utils:utils_lib",
            "//sdk",
            "@maven//:junit_junit",
            "@maven//:com_google_truth_truth",
        ],
        visibility = ["//visibility:private"],
        testonly = 1,
    )

    java_test(
        name = name,
        data = all_fixtures,
        runtime_deps = [name + "_lib"],
        test_class = _derive_test_class(test),
        env = (env or {}) | {
            "ASPECT_FIXTURES": " ".join(["$(rlocationpaths %s)" % (f,) for f in all_fixtures]),
        },
        **kwargs,
    )

def junit_test(test, deps = None, associates = None, **kwargs):
    """Creates a JUnit4 test. All JUnit dependencies are provided."""
    name = test.removesuffix(".kt")

    kt_jvm_library(
        name = name + "_lib",
        srcs = [test],
        deps = (deps or []) + [
            "@maven//:junit_junit",
            "@maven//:com_google_truth_truth",
        ],
        associates = associates or [],
        visibility = ["//visibility:private"],
        testonly = 1,
    )

    java_test(
        name = name,
        runtime_deps = [name + "_lib"],
        test_class = _derive_test_class(test),
        **kwargs,
    )
