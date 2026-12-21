load("//testing/rules/clangd:defs.bzl", "clangd_fixture")

package(
    default_testonly = 1,
    default_visibility = ["//testing/tests:__subpackages__"],
)

clangd_fixture(
    name = "compile_commands",
    srcs = glob(["compile_commands/**"]),
    modules = [
        "//testing/fixtures:rules_cc_0_1_1",
        "//testing/fixtures:rules_cc_0_2_9",
        "//testing/fixtures:rules_cc_latest",
    ],
    targets = [
        "//:compile_commands",
        "//other:compile_commands",
    ],
)
