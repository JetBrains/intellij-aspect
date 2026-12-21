load("@protobuf//bazel:java_proto_library.bzl", "java_proto_library")
load("@protobuf//bazel:proto_library.bzl", "proto_library")
load("@rules_java//java:defs.bzl", "java_binary")
load("@rules_kotlin//kotlin:jvm.bzl", "kt_jvm_library")

package(default_testonly = True)

proto_library(
    name = "clangd_proto",
    srcs = ["clangd.proto"],
    deps = ["//testing/rules/fixture:fixture_proto"],
)

java_proto_library(
    name = "clangd_java_proto",
    deps = [":clangd_proto"],
)

kt_jvm_library(
    name = "builder_lib",
    srcs = [
        "builder.kt",
        "clangd.kt",
    ],
    deps = [
        ":clangd_java_proto",
        "//private/lib:sandbox",
        "//private/lib:zip",
        "//testing/rules/fixture:fixture_java_proto",
        "//testing/rules/worker:builder_lib",
        "@maven//:com_fasterxml_jackson_core_jackson_databind",
        "@protobuf//:protobuf_java",
        "@rules_java//java/runfiles",
    ],
)

# worker building clangd fixtures, see defs.bzl
java_binary(
    name = "builder_bin",
    # empty on hosts without a clangd release
    data = ["@clangd"],
    main_class = "com.intellij.aspect.testing.rules.clangd.BuilderKt",
    visibility = ["//testing/fixtures:__subpackages__"],
    runtime_deps = [":builder_lib"],
)

kt_jvm_library(
    name = "fixture_lib",
    srcs = ["fixture.kt"],
    visibility = ["//testing:__subpackages__"],
    exports = [":clangd_java_proto"],
    deps = [
        ":clangd_java_proto",
        "@maven//:com_google_truth_truth",
        "@maven//:junit_junit",
        "@protobuf//:protobuf_java",
        "@rules_java//java/runfiles",
    ],
)
