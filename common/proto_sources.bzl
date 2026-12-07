# Copyright 2026 JetBrains s.r.o.
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#     http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.

load("//common:artifact_location.bzl", "artifact_location")
load("//common:common.bzl", "intellij_common")

def _join(*parts):
    return "/".join([part for part in parts if part])

def _strip_import_prefix(ctx):
    """Returns repository relative prefix that `proto_library` strips from `srcs`"""
    strip_import_prefix = getattr(ctx.rule.attr, "strip_import_prefix", "/")
    if strip_import_prefix.startswith("/"):
        strip_import_prefix = strip_import_prefix[1:]
    else:
        strip_import_prefix = _join(ctx.label.package, strip_import_prefix)
    return strip_import_prefix.removesuffix("/")

def _srcs_by_import_path(ctx, get_import_path):
    """
    With `strip_import_prefix` or `import_prefix`, `proto_library` puts symlink of each `srcs` file at
    `<package>/_virtual_imports/<name>/<import_prefix>/<path without strip_import_prefix>`.
    On Windows, Bazel writes a copy instead of a symlink.
    """
    import_prefix = getattr(ctx.rule.attr, "import_prefix", None) or ""
    strip_import_prefix = _strip_import_prefix(ctx)

    srcs_by_import_path = {}
    for src in getattr(ctx.rule.files, "srcs", None) or []:
        # `src` is not under `_virtual_imports`, so this is its repository relative path
        path = get_import_path(src)
        if strip_import_prefix:
            if not path.startswith(strip_import_prefix + "/"):
                continue
            path = path[len(strip_import_prefix + "/"):]
        srcs_by_import_path[_join(import_prefix, path)] = src
    return srcs_by_import_path

def _is_virtual_import(ctx, source):
    return source.owner == ctx.label and ("_virtual_imports/%s/" % ctx.label.name) in source.short_path

def _source_mappings(ctx, proto_info, get_import_path):
    direct_sources = proto_info.direct_sources
    srcs_by_import_path = None
    mappings = []
    for source in direct_sources:
        import_path = get_import_path(source)
        src = None
        if _is_virtual_import(ctx, source):
            if srcs_by_import_path == None:
                srcs_by_import_path = _srcs_by_import_path(ctx, get_import_path)
            src = srcs_by_import_path.get(import_path)
        mappings.append(intellij_common.struct(
            import_path = import_path,
            proto_file = artifact_location.from_file(source),
            source_file = artifact_location.from_file(src) if src else None,
        ))
    return mappings

proto_sources = struct(
    source_mappings = _source_mappings,
)
