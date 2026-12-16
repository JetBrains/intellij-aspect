load("//testing/rules:defs.bzl", "test_fixture")

package(
    default_testonly = 1,
    default_visibility = ["//testing/tests:__subpackages__"],
)

_MODULES = [
    "//testing/fixtures:rules_cc_latest",
    "//testing/fixtures:rules_python_latest",
    "//testing/fixtures:rules_java_latest",
    "//testing/fixtures/registry:cc_false_toolchain",
]

test_fixture(
    name = "simple",
    srcs = glob(["simple/**"]),
    bazel = ">=8",
    modules = _MODULES,
    rule_sets = [
        "cc",
        "java",
        "python",
    ],
    targets = ["//:all"],
)

test_fixture(
    name = "genrule",
    srcs = glob(["genrule/**"]),
    bazel = ">=8",
    modules = ["//testing/fixtures:rules_java_latest"],
    rule_sets = ["java"],
    targets = ["//:sample_output"],
)

test_fixture(
    name = "filegroup",
    srcs = glob(["filegroup/**"]),
    modules = [],
    outputs = "build",
    rule_sets = [],
    targets = [
        "//:app_config",
        "//:tool",
        "//:tool_with_filegroup_srcs",
        "//:groups",
    ],
    use_msys2 = True,
)

test_fixture(
    name = "custom_rules",
    srcs = glob(["custom_rules/**"]),
    modules = [],
    rule_sets = [],
    targets = ["//..."],
    use_msys2 = True,
)

test_fixture(
    name = "noidedeps",
    srcs = glob(["noidedeps/**"]),
    bazel = ">=8",
    modules = ["//testing/fixtures:rules_java_latest"],
    outputs = "build",
    rule_sets = ["java"],
    targets = ["//:main"],
)

test_fixture(
    name = "noidedeps-drop",
    srcs = glob(["noidedeps/**"]),
    bazel = ">=8",
    drop_no_ide = True,
    modules = ["//testing/fixtures:rules_java_latest"],
    outputs = "build",
    rule_sets = ["java"],
    strip_prefix = "noidedeps",
    targets = ["//:main"],
)
