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

_CLANGD_RELEASE_URL = "https://github.com/clangd/clangd/releases/download/{version}/clangd-{platform}-{version}.zip"

_BUILD_FILE = """
package(default_visibility = ["//visibility:public"])

filegroup(
    name = "clangd",
    # clangd finds the builtin headers relative to its binary
    srcs = {srcs},
)
"""

def _platform_name(rctx):
    """Returns the platform name of the release for the host, None if there is no release for the host."""
    name = rctx.os.name.lower()
    arch = rctx.os.arch.lower()

    # the macOS release is a universal binary
    if name.startswith("mac os"):
        return "mac"

    # the linux release is only available for x86_64
    if name.startswith("linux") and (arch.startswith("amd64") or arch.startswith("x86_64")):
        return "linux"

    return None

def _clangd_impl(rctx):
    platform = _platform_name(rctx)

    # tests that require clangd are skipped on unsupported hosts
    if not platform or platform not in rctx.attr.sha256:
        rctx.file("BUILD", _BUILD_FILE.format(srcs = "[]"))
        return

    rctx.download_and_extract(
        url = _CLANGD_RELEASE_URL.format(version = rctx.attr.version, platform = platform),
        sha256 = rctx.attr.sha256[platform],
        stripPrefix = "clangd_" + rctx.attr.version,
    )

    rctx.file("BUILD", _BUILD_FILE.format(srcs = '["bin/clangd"] + glob(["lib/clang/**"])'))

clangd = repository_rule(
    implementation = _clangd_impl,
    attrs = {
        "version": attr.string(mandatory = True),
        "sha256": attr.string_dict(mandatory = True),
    },
    doc = "Downloads the clangd release for the host platform.",
)
