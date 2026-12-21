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

load("@bazel_env//:environment.bzl", _bazel_env = "environment")
load("@bazel_skylib//rules:common_settings.bzl", "BuildSettingInfo")
load(":config.bzl", "TestMatrix", "config_hash", "config_name", "merge_matrixes", "serialize_test_config")
load("module_dep.bzl", "BCRFlagProvider")

# maps the outputs attribute to the Outputs enum of worker.proto
_OUTPUTS = {
    "info": 0,
    "build": 1,
    "capture": 2,
    "debug": 3,
    "cc_tools": 4,
}

def _test_fixture_impl(ctx):
    output_protos = []
    profile_files = []
    exec_log_files = []

    matrix = merge_matrixes([it[TestMatrix] for it in ctx.attr.configs])

    for config in matrix.configs:
        unique_hash = config_hash(config)

        output_proto = ctx.actions.declare_file("%s-%s.intellij-aspect-fixture" % (ctx.label.name, unique_hash))
        profile_file = ctx.actions.declare_file("%s-%s_profile.gz" % (ctx.label.name, unique_hash))
        exec_log_file = ctx.actions.declare_file("%s-%s_exec.log.zst" % (ctx.label.name, unique_hash))

        worker_options = proto.encode_text(struct(
            bazelisk = ctx.file._bazelisk.path,
            registry_files = [file.path for file in ctx.files._registry_files],
            max_servers = ctx.attr._max_servers[BuildSettingInfo].value,
            repo_cache = ctx.attr._repo_cache[BuildSettingInfo].value,
            repo_contents_cache = ctx.attr._repo_contents_cache[BuildSettingInfo].value,
            worker_dir = ctx.attr._worker_dir[BuildSettingInfo].value,
        ))

        work_arguments = proto.encode_text(struct(
            output_proto = output_proto.path,
            output_profile = profile_file.path,
            output_exec_log = exec_log_file.path,
            project_archive = ctx.file.project.path,
            aspect_bcr_archive = ctx.file._aspect_bcr.path,
            config = serialize_test_config(config),
            targets = ctx.attr.targets,
            outputs = _OUTPUTS[ctx.attr.outputs],
            extra_flags = ctx.attr.extra_flags + (ctx.attr._bcr_extra_flags[BCRFlagProvider].flags if config.aspect_deployment == "bcr" else []),
        ))

        response_file = ctx.actions.declare_file("%s-%s_work_arguments.textproto" % (ctx.label.name, unique_hash))
        ctx.actions.write(response_file, work_arguments)

        flagfile = ctx.actions.declare_file("%s-%s_flagfile" % (ctx.label.name, unique_hash))
        ctx.actions.write(flagfile, "PROTO:%s\n" % response_file.path)

        env = {}

        bazel_sh = _bazel_env.get("BAZEL_SH", default = "")
        if ctx.attr.use_msys2 and bazel_sh:
            env["BAZEL_SH"] = bazel_sh

        ctx.actions.run(
            inputs = [
                flagfile,
                response_file,
                ctx.file._bazelisk,
                ctx.file.project,
                ctx.file._aspect_bcr,
            ] + ctx.files._registry_files,
            executable = ctx.executable.builder,
            arguments = [worker_options, "@" + flagfile.path],
            outputs = [output_proto, profile_file, exec_log_file],
            mnemonic = "FixtureBuilder",
            progress_message = "Building test fixture for %{label} " + config_name(config),
            execution_requirements = {
                "supports-multiplex-workers": "1",
                "requires-worker-protocol": "proto",
                "requires-network": "1",
            },
            env = env,
        )

        output_protos.append(output_proto)
        profile_files.append(profile_file)
        exec_log_files.append(exec_log_file)

    return [
        DefaultInfo(files = depset(output_protos)),
        OutputGroupInfo(debug = depset(profile_files + exec_log_files)),
    ]

test_fixture = rule(
    attrs = {
        "project": attr.label(
            allow_single_file = [".zip"],
            mandatory = True,
        ),
        "configs": attr.label_list(
            providers = [TestMatrix],
            mandatory = True,
        ),
        "targets": attr.string_list(
            mandatory = True,
            doc = "list of targets to build for the fixture; do not use patterns",
        ),
        "outputs": attr.string(
            values = _OUTPUTS.keys(),
            default = "info",
            doc = """
                info: only intellij-info
                build: also intellij-build
                capture: like build and store the content of all generated files (*.intellij-generated-*)
                cc_tools: intellij-info and intellij-cc-tools
                debug: run the cc debug aspect and request intellij-info and intellij-debug
            """,
        ),
        "use_msys2": attr.bool(
            default = False,
            doc = "whether to enable MSYS2 when building on Windows",
        ),
        "extra_flags": attr.string_list(
            doc = "additional flags passed to the Bazel build",
        ),
        "_aspect_bcr": attr.label(
            allow_single_file = [".zip"],
            default = Label("//:archive_test"),
        ),
        "_registry_files": attr.label_list(
            allow_files = [".zip"],
            default = [Label("@bcr_archive//:bcr.zip"), Label("//testing/fixtures/registry")],
        ),
        "_bazelisk": attr.label(
            allow_single_file = True,
            cfg = "exec",
            default = Label("@bazelisk//:executable"),
        ),
        "builder": attr.label(
            doc = "worker building the fixture for one configuration, see //testing/rules/worker:worker.kt",
            cfg = "exec",
            executable = True,
            default = Label("//testing/rules/worker:builder_bin"),
        ),
        "_max_servers": attr.label(
            default = Label("//testing/rules:max_servers"),
        ),
        "_repo_cache": attr.label(
            default = Label("//testing/rules:repo_cache"),
        ),
        "_repo_contents_cache": attr.label(
            default = Label("//testing/rules:repo_contents_cache"),
        ),
        "_worker_dir": attr.label(
            default = Label("//testing/rules:worker_dir"),
        ),
        "_bcr_extra_flags": attr.label(
            default = Label("//testing/fixtures:bcr_extra_flags"),
        ),
    },
    implementation = _test_fixture_impl,
)
