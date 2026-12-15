load("//testing/rules:defs.bzl", "bcr_flags", "test_module_deps")

package(
    default_testonly = 1,
    default_visibility = ["//testing/fixtures:__subpackages__"],
)

test_module_deps(
    module_name = "rules_cc",
    versions = [
        "0.1.1",
        "0.2.9",
        "0.2.29",
    ],
)

test_module_deps(
    module_name = "rules_foreign_cc",
    versions = [
        "0.16.0",
    ],
)

test_module_deps(
    flags = [
        "build --java_runtime_version=remotejdk_21 --java_language_version=21",
        "build --tool_java_runtime_version=remotejdk_21 --tool_java_language_version=21",
    ],
    module_name = "rules_java",
    versions = [
        "8.16.1",
        "9.3.0",
        "9.9.0",
        "10.0.0",
    ],
)

test_module_deps(
    flags = [
        "build --java_runtime_version=remotejdk_21 --java_language_version=21",
        "build --tool_java_runtime_version=remotejdk_21 --tool_java_language_version=21",
        # required for implicit dependency on rules go
        "common --incompatible_autoload_externally=+@rules_cc",
    ],
    module_name = "rules_kotlin",
    versions = [
        "2.2.0",
        "2.3.20",
        "2.4.21",
        "2.5.0",
    ],
)

_SCALA_CONFIG = """
scala_config = use_extension(
    "@rules_scala//scala/extensions:config.bzl",
    "scala_config",
)
scala_config.settings(scala_version = "2.13.17")

scala_deps = use_extension(
    "@rules_scala//scala/extensions:deps.bzl",
    "scala_deps",
)
scala_deps.scala()
scala_deps.scalatest()
"""

test_module_deps(
    config = _SCALA_CONFIG,
    flags = [
        "build --java_runtime_version=remotejdk_21 --java_language_version=21",
        "build --tool_java_runtime_version=remotejdk_21 --tool_java_language_version=21",
        "common --repo_env=BAZEL_JVM_FETCH_SOURCES=false",
    ],
    module_name = "rules_scala",
    versions = [
        "7.1.6",
        "7.4.1",
    ],
)

test_module_deps(
    flags = [
        # required for implicit dependency on rules go
        "common --incompatible_autoload_externally=+@rules_cc",
    ],
    module_name = "protobuf",
    versions = [
        "21.7",
        "36.2",
        "37.0",
    ],
)

test_module_deps(
    module_name = "rules_proto",
    versions = [
        "5.3.0-21.7",
        "7.1.0",
    ],
)

test_module_deps(
    module_name = "rules_python",
    versions = [
        "1.4.0",
        "1.6.3",
        "1.9.0",
        "2.3.4",
        "2.5.2",
    ],
)

test_module_deps(
    flags = [
        # required for Bazel 9.1.0 compatability
        "common --incompatible_autoload_externally=+@rules_cc",
    ],
    module_name = "rules_go",
    versions = [
        "0.49.0",
        "0.65.0",
    ],
)

test_module_deps(
    module_name = "platforms",
    versions = ["1.1.0"],
)

test_module_deps(
    module_name = "apple_support",
    versions = ["2.13.0"],
)

test_module_deps(
    module_name = "bazel_features",
    versions = ["1.55.0"],
)

_TOOLCHAINS_LLVM_CONFIG = """
llvm = use_extension("@toolchains_llvm//toolchain/extensions:llvm.bzl", "llvm")
llvm.toolchain(llvm_version = "23.1.3")
use_repo(llvm, "llvm_toolchain")

register_toolchains("@llvm_toolchain//:all")
"""

test_module_deps(
    config = _TOOLCHAINS_LLVM_CONFIG,
    module_name = "toolchains_llvm",
    versions = ["1.11.3"],
    # The bazel_features version is part of the repo contents cache key of the LLVM
    # repository (~8 GB unpacked). Pinning it to the highest version required by any
    # fixture module avoids one LLVM copy per resolved bazel_features version.
    deps = [":bazel_features_latest"],
)

bcr_flags(
    name = "bcr_extra_flags",
    flags = [
        "--java_runtime_version=remotejdk_21",
        "--java_language_version=21",
        "--tool_java_runtime_version=remotejdk_21",
        "--tool_java_language_version=21",
    ],
)
