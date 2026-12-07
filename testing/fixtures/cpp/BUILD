load("//testing/rules:defs.bzl", "test_fixture")

package(
    default_testonly = 1,
    default_visibility = ["//testing/tests:__subpackages__"],
)

_MODULES = [
    "//testing/fixtures:rules_cc_0_1_1",
    "//testing/fixtures:rules_cc_0_2_9",
    "//testing/fixtures:rules_cc_latest",
]

test_fixture(
    name = "simple",
    srcs = glob(["simple/**"]),
    modules = _MODULES + ["//testing/fixtures:toolchains_llvm_latest"],
    rule_sets = ["cc"],
    targets = ["//:all"],
    use_msys2 = True,
)

test_fixture(
    name = "generated_toolchain",
    srcs = glob(["simple/**"]),
    modules = _MODULES + ["//testing/fixtures/registry:cc_generated_toolchain"],
    outputs = "cc_tools",
    rule_sets = ["cc"],
    strip_prefix = "simple",
    targets = ["//:all"],
    use_msys2 = True,
)

test_fixture(
    name = "generated_toolchain_build",
    srcs = glob(["simple/**"]),
    modules = _MODULES + ["//testing/fixtures/registry:cc_generated_toolchain"],
    outputs = "build",
    rule_sets = ["cc"],
    strip_prefix = "simple",
    targets = ["//:all"],
    use_msys2 = True,
)

test_fixture(
    name = "apple_support",
    srcs = glob(["simple/**"]),
    bazel = ">=7",
    modules = [
        "//testing/fixtures:apple_support_latest",
        "//testing/fixtures:rules_cc_latest",
    ],
    outputs = "capture",
    rule_sets = ["cc"],
    strip_prefix = "simple",
    target_compatible_with = ["@platforms//os:macos"],
    targets = ["//:main"],
)

test_fixture(
    name = "debug",
    srcs = glob(["simple/**"]),
    bazel = ">=8",
    extra_flags = [
        "--compilation_mode=dbg",
        "--fission=yes",
    ],
    # order matters: apple support needs to be listed first
    modules = [
        "//testing/fixtures:apple_support_latest",
        "//testing/fixtures:platforms_latest",
    ] + _MODULES,
    outputs = "debug",
    rule_sets = [
        "cc",
        "platforms",
    ],
    strip_prefix = "simple",
    targets = [
        "//:main",
        "//:test",
        "//params",
    ],
    use_msys2 = True,
)

test_fixture(
    name = "transition",
    srcs = glob(["transition/**"]),
    modules = _MODULES + ["//testing/fixtures/registry:cc_false_toolchain"],
    rule_sets = ["cc"],
    targets = ["//:all"],
)

test_fixture(
    name = "builtin",
    srcs = glob(["builtin/**"]),
    bazel = "<=8",
    builtin = True,
    modules = _MODULES + ["//testing/fixtures/registry:cc_false_toolchain"],
    rule_sets = ["cc"],
    targets = ["//:main"],
)

test_fixture(
    name = "tool",
    srcs = glob(["tool/**"]),
    bazel = ">=8",
    modules = _MODULES + ["//testing/fixtures/registry:cc_false_toolchain"],
    rule_sets = ["cc"],
    targets = ["//:tool"],
)

test_fixture(
    name = "custom_toolchain",
    srcs = glob(["custom_toolchain/**"]),
    extra_flags = ["--extra_toolchains=//:sdp_toolchain"],
    modules = _MODULES,
    outputs = "build",
    rule_sets = ["cc"],
    targets = ["//:main"],
    use_msys2 = True,
)

test_fixture(
    name = "layout_default",
    srcs = glob(["layout/**"]),
    bazel = ">=8",
    extra_flags = [
        "--noexperimental_sibling_repository_layout",
        "--inject_repository=external_module=module",
    ],
    modules = _MODULES + ["//testing/fixtures/registry:cc_false_toolchain"],
    outputs = "build",
    rule_sets = ["cc"],
    strip_prefix = "layout",
    targets = ["//main:main"],
)

test_fixture(
    name = "layout_sibling",
    srcs = glob(["layout/**"]),
    bazel = ">=8",
    extra_flags = [
        "--experimental_sibling_repository_layout",
        "--inject_repository=external_module=module",
    ],
    modules = _MODULES + ["//testing/fixtures/registry:cc_false_toolchain"],
    outputs = "build",
    rule_sets = ["cc"],
    strip_prefix = "layout",
    targets = ["//main:main"],
)

filegroup(
    name = "layout",
    testonly = 1,
    srcs = [
        ":layout_default",
        ":layout_sibling",
    ],
)
