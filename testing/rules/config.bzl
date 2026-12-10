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

load(":module_dep.bzl", "TestModuleDep")

TestConfig = provider(
    doc = "Single fixture configuration (Bazel version, modules, aspects).",
    fields = {
        "bazel": "str - Bazel version string (e.g., 8.6.0).",
        "modules": "list[TestModuleDep] - List of BCR modules the fixture depends upon.",
        "rule_sets": "list[str] - rule sets (cc, foreign_cc, python, java, kotlin, scala, go, proto, legacy_rules_proto, platforms) for which the aspects should be used when building the fixture.",
        "aspect_deployment": "str - Aspect deployment option (bcr, materialized, builtin).",
        "drop_no_ide": "bool - Wheter to pass drop_no_ide to the asepct defintion.",
    },
)

TestMatrix = provider(
    doc = "Collection of derived test configurations.",
    fields = {
        "configs": "list[TestConfig] - Materialized configurations to execute.",
    },
)

def config_hash(config):
    """
    Generates a unique hash for the configuration. Used to generate unique file
    names for every fixture.
    """
    parts = [config.bazel]
    parts.extend(["%s:%s" % (m.name, m.version) for m in config.modules])
    parts.append(config.aspect_deployment)
    parts.append(str(config.drop_no_ide))
    parts.extend(config.rule_sets)

    return hash(".".join(parts))

def config_name(config):
    """
    A user friendly name for the configuration, including bazel and module
    versions.
    """
    parts = ["bazel:%s" % config.bazel, "deploy:%s" % config.aspect_deployment] + (
        ["drop no-ide"] if config.drop_no_ide else []
    ) + [
        "%s:%s" % (m.name, m.version)
        for m in config.modules
    ]

    return "[%s]" % ", ".join(parts)

def serialize_test_config(config):
    """Returns a struct that can be encoded into the proto representation of a test config."""
    aspect_deployment_map = {
        "bcr": 0,
        "materialized": 1,
        "builtin": 2,
    }
    rule_set_map = {
        "cc": 0,
        "python": 1,
        "java": 2,
        "kotlin": 3,
        "scala": 4,
        "go": 5,
        "proto": 6,
        "legacy_rules_proto": 7,
        "foreign_cc": 8,
        "platforms": 9,
    }

    return struct(
        bazel_version = config.bazel,
        modules = [
            struct(name = it.name, version = it.version, config = it.config, flags = it.flags)
            for it in config.modules
        ],
        rule_sets = [rule_set_map[r] for r in config.rule_sets],
        aspect_deployment = aspect_deployment_map[config.aspect_deployment],
        drop_no_ide = config.drop_no_ide,
    )

def merge_matrixes(matrixes):
    configs = [
        config
        for matrix in matrixes
        for config in matrix.configs
    ]

    return TestMatrix(configs = configs)

def _add_module_deps(modules):
    """
    Appends the deps of all modules to the list. Explicitly listed modules take
    precedence over deps, conflicting versions between deps are an error.
    """
    explicit = {m.name: True for m in modules}
    implicit = {}

    for module in modules:
        for dep in module.deps.to_list():
            if dep.name in explicit:
                continue

            if dep.name in implicit and implicit[dep.name].version != dep.version:
                fail("conflicting versions for implicit module dependency %s: %s and %s" % (
                    dep.name,
                    implicit[dep.name].version,
                    dep.version,
                ))

            implicit[dep.name] = dep

    return modules + implicit.values()

def _test_matrix_impl(ctx):
    deps = [it[TestModuleDep] for it in ctx.attr.modules]

    # group TestModuleDep targets by module name
    groups = {}
    for dep in deps:
        if dep.name not in groups:
            groups[dep.name] = []
        groups[dep.name].append(dep)

    # calculate the cartesian product of all module combinations
    module_combinations = [[]]
    for name, dep_list in groups.items():
        new_combinations = []
        for combo in module_combinations:
            for dep in dep_list:
                new_combinations.append(combo + [dep])

        module_combinations = new_combinations

    module_combinations = [_add_module_deps(modules) for modules in module_combinations]

    configs = [
        TestConfig(
            bazel = version,
            modules = modules,
            rule_sets = ctx.attr.rule_sets,
            aspect_deployment = ctx.attr.aspect_deployment,
            drop_no_ide = ctx.attr.drop_no_ide,
        )
        for version in ctx.attr.bazel
        for modules in module_combinations
    ]

    return [TestMatrix(configs = configs)]

test_matrix = rule(
    implementation = _test_matrix_impl,
    doc = "Generates a test matrix from the cartesian product of Bazel versions, module versions, and a deployment mode.",
    attrs = {
        "bazel": attr.string_list(
            mandatory = True,
            doc = "bazel version strings to test (e.g., ['8.6.0', '9.0.0'])",
        ),
        "modules": attr.label_list(
            mandatory = True,
            providers = [TestModuleDep],
            doc = "list of TestModuleDep targets the fixture depends upon, generates matrix over all provided versions",
        ),
        "rule_sets": attr.string_list(
            mandatory = True,
            doc = "list of rule_sets (cc, foreign_cc, python, java, kotlin, scala, go, proto, legacy_rules_proto, platforms) for which the respective module aspects should be used",
        ),
        "aspect_deployment": attr.string(
            default = "bcr",
            values = ["bcr", "materialized", "builtin"],
            doc = "aspect deployment option: bcr (default), materialized, or builtin",
        ),
        "drop_no_ide": attr.bool(
            default = False,
            doc = "Whether the aspect should be instructed to reduce no-ide targets to tomb-stone entries.",
        ),
    },
    provides = [TestMatrix],
)

def _test_matrix_suite_impl(ctx):
    return [merge_matrixes([it[TestMatrix] for it in ctx.attr.deps])]

test_matrix_suite = rule(
    implementation = _test_matrix_suite_impl,
    doc = "Merges multiple test matrices into a single matrix.",
    attrs = {
        "deps": attr.label_list(
            mandatory = True,
            providers = [TestMatrix],
            doc = "list of test_matrix targets to merge",
        ),
    },
    provides = [TestMatrix],
)
