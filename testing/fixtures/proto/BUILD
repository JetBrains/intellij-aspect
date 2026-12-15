load("//testing/rules:defs.bzl", "test_fixture")

package(
    default_testonly = 1,
    default_visibility = ["//testing/tests:__subpackages__"],
)

_MODULES = [
    "//testing/fixtures:rules_java_latest",
    "//testing/fixtures:protobuf_36_2",
    "//testing/fixtures:protobuf_latest",
    "//testing/fixtures:toolchains_llvm_latest",
]

_RULES_PROTO_MODULES = [
    "//testing/fixtures:rules_java_9_3_0",
    "//testing/fixtures:rules_proto_7_1_0",
    "//testing/fixtures:toolchains_llvm_latest",
]

_MODULES_OLD = [
    "//testing/fixtures:protobuf_21_7",
    "//testing/fixtures:rules_proto_5_3_0-21_7",
]

test_fixture(
    name = "simple",
    srcs = glob(["simple/**"]),
    bazel = ">=8",  # only very old versions of protobuf support bazel 7
    modules = _MODULES,
    outputs = select(
        {
            "@bazel_tools//src/conditions:windows": "info",
            "//conditions:default": "build",
        },
    ),
    rule_sets = [
        "proto",
        "java",
    ],
    targets = [
        "//...",
    ],
)

test_fixture(
    name = "rules_proto_simple",
    srcs = glob(["rules_proto_simple/**"]),
    bazel = "8",  # rules_proto is not bazel-9 ready
    bcr = False,
    modules = _RULES_PROTO_MODULES,
    outputs = select(
        {
            "@bazel_tools//src/conditions:windows": "info",
            "//conditions:default": "build",
        },
    ),
    rule_sets = [
        "legacy_rules_proto",
        "java",
    ],
    targets = [
        "//...",
    ],
)

test_fixture(
    name = "old_proto",
    srcs = glob(["old/**"]),
    bazel = "7",
    bcr = False,
    builtin = True,
    extra_flags = [
        "--java_language_version=11",
        "--java_runtime_version=remotejdk_11",
        "--java_language_version=11",
        "--tool_java_runtime_version=remotejdk_11",
        "--tool_java_language_version=11",
    ],
    materialized = False,
    modules = _MODULES_OLD,
    outputs = select(
        {
            "@bazel_tools//src/conditions:windows": "info",
            "//conditions:default": "build",
        },
    ),
    rule_sets = [
        "java",
        "proto",
    ],
    strip_prefix = "old",
    targets = [
        "//...",
    ],
)

test_fixture(
    name = "old_rules_proto",
    srcs = glob(["old/**"]),
    bazel = "7",
    bcr = False,
    builtin = True,
    extra_flags = [
        "--java_language_version=11",
        "--java_runtime_version=remotejdk_11",
        "--java_language_version=11",
        "--tool_java_runtime_version=remotejdk_11",
        "--tool_java_language_version=11",
    ],
    materialized = False,
    modules = _MODULES_OLD,
    outputs = select(
        {
            "@bazel_tools//src/conditions:windows": "info",
            "//conditions:default": "build",
        },
    ),
    rule_sets = [
        "java",
        "legacy_rules_proto",
    ],
    strip_prefix = "old",
    targets = [
        "//...",
    ],
)
