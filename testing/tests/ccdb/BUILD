load("//testing/rules:defs.bzl", "test_runner")

test_runner(
    fixture = "//testing/fixtures/ccdb:compile_commands",
    target_compatible_with = select({
        "@platforms//os:windows": ["@platforms//:incompatible"],
        "//conditions:default": [],
    }),
    test = "CompileCommandsTest.kt",
    deps = [
        "//testing/rules/clangd:fixture_lib",
        "@maven//:com_fasterxml_jackson_core_jackson_databind",
    ],
)
