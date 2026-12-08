load("//intellij:testing.bzl", "intellij_aspect_test")
load("//testing/rules:defs.bzl", "test_runner")

test_runner(
    fixture = "//testing/fixtures/java:simple",
    test = "SimpleTest.kt",
)

test_runner(
    fixture = "//testing/fixtures/java:simple7",
    test = "SimpleTest.kt",
    test_name = "SimpleTest7",
)

test_runner(
    fixture = "//testing/fixtures/java:macro",
    test = "MacroTest.kt",
)

test_runner(
    fixture = "//testing/fixtures/java:macro7",
    test = "MacroTest.kt",
    test_name = "MacroTest7",
)

test_runner(
    fixture = "//testing/fixtures/java:plugin",
    test = "PluginTest.kt",
)

test_runner(
    fixture = "//testing/fixtures/java:forwardedArtifacts",
    test = "ForwardTest.kt",
)

test_runner(
    fixture = "//testing/fixtures/java:forwardedArtifacts7",
    test = "ForwardTest.kt",
    test_name = "ForwardTest7",
)

test_runner(
    fixture = "//testing/fixtures/java:resources",
    test = "ResourcesTest.kt",
)

test_runner(
    fixture = "//testing/fixtures/java:top_level_toolchain",
    test = "SimpleTest.kt",
    test_name = "TopLevelToolchain",
)

intellij_aspect_test(
    name = "aspect_test",
    deps = [
        "@maven//:com_google_guava_guava",
        "@maven//:com_google_truth_truth",
    ],
)
