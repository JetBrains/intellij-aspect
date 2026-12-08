load("//testing/rules:defs.bzl", "test_fixture")

package(
    default_testonly = 1,
    default_visibility = ["//testing/tests:__subpackages__"],
)

_MODULES_OLD = [
    "//testing/fixtures:rules_java_8_16_1",
    "//testing/fixtures:rules_java_9_9_0",
]

_MODULES = _MODULES_OLD + [
    "//testing/fixtures:rules_java_latest",
]

_MODULES_OLD_FAKE_CC = _MODULES_OLD + [
    "//testing/fixtures/registry:cc_false_toolchain",
]

_MODULES_FAKE_CC = _MODULES + [
    "//testing/fixtures/registry:cc_false_toolchain",
]

test_fixture(
    name = "simple",
    srcs = glob(["simple/**"]),
    bazel = ">=8",
    modules = _MODULES,
    outputs = "build",
    rule_sets = ["java"],
    targets = [
        "//:main",
        "//test/...",
    ],
    use_msys2 = True,
)

test_fixture(
    name = "simple7",
    srcs = glob(["simple/**"]),
    bazel = "7",
    modules = _MODULES_OLD,
    outputs = "build",
    rule_sets = ["java"],
    strip_prefix = "simple",
    targets = [
        "//:main",
        "//test/...",
    ],
    use_msys2 = True,
)

test_fixture(
    name = "top_level_toolchain",
    srcs = glob(["simple/**"]),
    bazel = ">=8",
    modules = _MODULES,
    outputs = "build",
    rule_sets = ["java"],
    strip_prefix = "simple",
    targets = [
        "//:main",
        "//test/...",
        "@rules_java//toolchains:current_java_toolchain",
    ],
    use_msys2 = True,
)

test_fixture(
    name = "macro",
    srcs = glob(["macro/**"]),
    bazel = ">=8",
    modules = _MODULES_FAKE_CC,
    rule_sets = ["java"],
    targets = ["//..."],
)

test_fixture(
    name = "macro7",
    srcs = glob(["macro/**"]),
    bazel = "7",
    modules = _MODULES_OLD_FAKE_CC,
    rule_sets = ["java"],
    strip_prefix = "macro",
    targets = ["//..."],
)

test_fixture(
    name = "plugin",
    srcs = glob(["plugin/**"]),
    bazel = ">=8",
    modules = _MODULES,
    outputs = "build",
    rule_sets = ["java"],
    targets = ["//:java_lib"],
)

test_fixture(
    name = "forwardedArtifacts",
    srcs = glob(["forwardedArtifacts/**"]),
    bazel = ">=8",
    modules = _MODULES,
    outputs = "build",
    rule_sets = ["java"],
    targets = ["//..."],
    use_msys2 = True,
)

test_fixture(
    name = "forwardedArtifacts7",
    srcs = glob(["forwardedArtifacts/**"]),
    bazel = "7",
    modules = _MODULES_OLD,
    outputs = "build",
    rule_sets = ["java"],
    strip_prefix = "forwardedArtifacts",
    targets = ["//..."],
    use_msys2 = True,
)

test_fixture(
    name = "resources",
    srcs = glob(["resources/**"]),
    bazel = ">=8",
    modules = _MODULES,
    outputs = "build",
    rule_sets = ["java"],
    targets = ["//:hello"],
    use_msys2 = True,
)
