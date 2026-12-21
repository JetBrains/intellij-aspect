# IntelliJ Aspect

A modular, non-templated Bazel aspect framework for IntelliJ IDE integration. The key design change 
is splitting language/toolchain logic into independent **modules** that each contribute a function 
that produces a dedicated struct that are then aggregated to a single textproto per target for IDE 
import. Each module provides its function through an aspect that contains the function in its returned
provider (that is returned unconditionally). Those module aspects, however, do not walk the graph but 
are applied only to a single container target to collect the contributed functions.

This architecture significantly reduces templating (a major source of friction in the old
aspect). When deployed from the BCR no templating is needed at all; the materialized
fallback still requires rewriting load statements and generating a config file. The new
design also enables publishing to the **Bazel Central Registry (BCR)**.

> **Memory overhead:** the aspect's cost is benchmarked on every push to `main` against
> IntelliJ Community, Pigweed and Bazel. The current numbers are charted at
> <https://jetbrains.github.io/intellij-aspect/dev/bench/>, see
> [Performance tests](#performance-tests) for how to run them locally.

## Project Structure

```
intellij/       Main aggregator aspect (intellij_info_aspect)
modules/        Language & toolchain module aspects (cc, java, python, ...)
common/         Shared utilities (dependencies, artifact locations, IDE info serialization)
config/         Configuration system (Bazel version detection via repository rule, module list and generated aspect configuration)
sdk/            Public API: Kotlin deploy helpers and protobuf definitions
testing/        Test infrastructure (fixtures, rules, workers)
tools/          CLI utilities (deploy, measure, proto2json, format)
private/        Internal build rules and extensions (registry, bazelisk)
```

## Artifacts and Deployment

The top-level `BUILD` file defines four targets that package the aspect for different uses:

| Target | Format | Purpose |
|---|---|---|
| `archive_bcr` | tar.gz | Publication to the Bazel Central Registry |
| `archive_ide` | zip | Deployment from the IDE into a user's workspace |
| `local_deploy` | local registry | A minimal local BCR registry for development and testing |

These support three deployment modes:

**BCR** -- The aspect is fetched from the BCR as a regular `bazel_dep`. This is the
intended default. It requires the user to add
`bazel_dep(name = "intellij_aspect", version = "...")` to their `MODULE.bazel`.

**Materialized** -- The aspect sources are written directly into the workspace (like the
old aspect). This requires limited templating (rewriting load statements, generating a
config file) and serves as a transparent fallback when BCR is unavailable.

**Local Registry** -- A local registry and distdir are written into the workspace (e.g.
`.ijaspect/`), and `--registry` / `--distdir` flags are added to `.bazelrc`. This works
identically to BCR but without actually publishing, useful during development.

## SDK vs Aspect

The repository contains two Bazel modules:

- **`intellij_aspect_sdk`** (`MODULE.bazel`) -- The development module. It declares all
  build-time dependencies (rules_kotlin, rules_pkg, protobuf, maven artifacts, etc.) and
  extensions needed to build, test, and package the aspect. This is what you work with when
  developing.

- **`intellij_aspect`** (`MODULE.bazel.bcr`) -- The published module. It declares only the
  runtime rule-set dependencies needed by the aspect itself (rules_cc, rules_python,
  rules_java) with `max_compatibility_level` set high as high as possible to allow version 
  flexibility. This is what users depend on.

When building `archive_bcr`, `MODULE.bazel.bcr` is renamed to `MODULE.bazel` inside the
archive, so consumers see a clean `intellij_aspect` module.

The public API of the SDK is tracked in [`testing/tests/sdk/api.txt`](testing/tests/sdk/api.txt).
The test `//testing/tests/sdk:api_test` fails whenever the symbols of `//sdk` differ from that
file, so every API change has to be made explicit by updating the fixture:

```sh
bazel build //testing/tests/sdk:api_dump
install -m 644 bazel-bin/testing/tests/sdk/api_dump.txt testing/tests/sdk/api.txt
```

## Modules

Each language or toolchain gets its own aspect in `modules/` that
contributes, through its provider, a function to be called by the
main aspect that actually walks the target graph. The results of
those function calls can contribute to the overall result for the
respective target.

## Aspects

The modules are combined into two aspects, configured in [`config/BUILD`](config/BUILD).
The SDK bundles both as `INTELLIJ_ASPECT` and `INTELLIJ_CC_DEBUG_ASPECT`.

- **`config:aspect.bzl%intellij_aspect`** -- The sync aspect, running all language modules.
- **`config:cc_debug_aspect.bzl%intellij_cc_debug_aspect`** -- The debug aspect for C and C++
  targets. It runs `cc_debug_info`, which reports the compile and link command lines of
  each target and fills the `intellij-debug` output group, and `platform_info`, which reports
  the OS and CPU architecture of the target platform.

Both aspects provide `IntelliJInfo`, so one build must only run one of them.

## Output groups

The aspects define four output groups.

- **`intellij-info`** -- The output group containing the text-proto
  files with the IDE-relevant information on the targets used,
  using a [`TargetIdeInfo`](sdk/proto/ide_info.proto) message.

- **`intellij-build`** -- The output group with generated files
  needed for full indexing of the project, typically generated
  sources, e.g., by the the protobuf compiler.

- **`intellij-debug`** -- The output group of the debug aspect with
  the files the debugger reads: object files and archives (OSO on
  macOS), `.dwp` files with fission, `.pdb` files with MSVC and
  `.dSYM` bundles. Requesting it under `--remote_download_toplevel`
  ensures that these files are available on disk.

## Compile commands for clangd

The BCR module ships a `compile_commands` rule in [`tools/ccdb/defs.bzl`](tools/ccdb/defs.bzl) that writes
a `compile_commands.json` for the C and C++ sources of one package. Add one to every package
you work on and list the package's targets, private targets included:

```starlark
load("@intellij_aspect//tools/ccdb:defs.bzl", "compile_commands")

compile_commands(
    name = "compile_commands",
    deps = [":lib", ":main"],
)
```

`bazel build //pkg:compile_commands` writes `bazel-bin/pkg/compile_commands.json` with the paths of
this machine. The flags are derived from the `CcInfo` of the targets and their C++ toolchain, the
sources are not compiled. Only the listed targets are visited: their compilation context already
carries the flags of their dependencies, and sources of other packages are covered by the database
of that package.

clangd uses the closest `compile_commands.json` above a source file. Map the workspace to the bin
directory, then clangd finds the database of every package without any `.clangd` file:

```sh
clangd --path-mappings=<workspace>=$(bazel info bazel-bin)
```

Without the mapping, a symlink `pkg/compile_commands.json` to the database works as well.

## Testing Infrastructure

Tests live under `testing/` and are built around a matrix-based fixture system.

### Key concepts

**Fixtures** (`testing/fixtures/`) are small Bazel projects (cpp/simple, java/simple, etc.)
that get built with the aspect. A fixture is declared with `test_fixture()`, which
specifies the project sources, module dependencies, rule sets for which to use the aspect, and targets to build.

**Test matrix** -- Each fixture is automatically tested across a cartesian product of:
- **Bazel versions**: 7.7.1, 8.8.0, 9.2.0 (configurable via version specs like `">=8"`)
- **Deployment modes**: `bcr`, `materialized`, and optionally `builtin`
- **Module versions**: different versions of rule sets (e.g. rules_cc 0.1.1 vs 0.2.14)

**Test runners** (`test_runner()`) are Kotlin JUnit tests that consume a fixture. The
fixture data (aspect output files) is made available via the `AspectFixture` JUnit rule.

**Workers** -- Fixture builds are executed by a multiplex Bazel worker
(`testing/rules/worker/`). The number of Bazel servers per version is configurable via the
`--//testing/rules:max_servers` build setting (set to 1 in `.bazelrc` by default), avoiding
the overhead of spinning up a new server for every test configuration.

### Example

```starlark
# testing/fixtures/cpp/BUILD

test_module_deps(module_name = "rules_cc", versions = ["0.1.1", "0.2.14"])

test_fixture(
    name = "simple",
    srcs = glob(["simple/**"]),
    modules = [":rules_cc_latest"],
    rule_sets = ["cc"],
    targets = ["//:main"],
)
```

```starlark
# testing/tests/cpp/BUILD

test_runner(
    test = "SimpleTest.kt",
    fixture = "//testing/fixtures/cpp:simple",
)
```

### Running tests

```sh
bazel test //testing/tests/...
```

### Performance tests

The targets in `//testing/tests/perf:all` measure how much memory the aspect adds to an
analysis of a large, real-world project. Each one is a `heap_analysis` rule that downloads a
pinned snapshot of an upstream project (IntelliJ Community, Pigweed, Bazel), deploys the
aspect into it, and then runs the `//tools/measure` tool against it: first a baseline build
without the aspect, then a build with the aspect, repeated a few times each. The result is a
textproto report per project holding both series side by side, so the overhead can be read off
the `cmp` percentage.

```sh
bazel build //testing/tests/perf:intellij
cat bazel-bin/testing/tests/perf/intellij.textproto
```

Because the benchmarks build whole projects they are tagged `manual`, so a
`//testing/tests/...` wildcard never picks them up, and `exclusive`, so two of them never
compete for the same machine and skew each other's numbers. Each target pins the Bazel
version and the set of languages it measures. Expect multi-minute runtimes, and set the
existing test-infrastructure flag in `user.bazelrc` to keep repository downloads between runs:

```text
build --//testing/rules:repo_cache=~/.cache/intellij-aspect-repo
```

Every push to `main` runs all three projects in the `Benchmark` workflow
(`.github/workflows/benchmark.yml`). The reports are converted to JSON by
`//tools/measure:benchmark` and published as a continuously updated chart to 
<https://jetbrains.github.io/intellij-aspect/dev/bench/>.


## Tools

The CLI utilities under `tools/` are regular `bazel run` targets.

### //tools/deploy

Deploys the aspect into a project directory, which is what the IDE does on import and what the
test fixtures do for every test configuration. The deployment method is the first argument
(`bcr`, `materialized` or `builtin`), the target directory the second, and `-l/--languages`
selects the rule sets to deploy:

```sh
bazel run //tools/deploy -- materialized /path/to/project -l java,kotlin
```

Useful options: `-b/--bazel_version` (defaults to 9.2.0), `--relative_path` to choose where
inside the project the aspect is written, and `--rule_remap` to point a language at a
non-standard rule set repository (e.g. `cc=@my_rules_cc`).

### //tools/measure

The benchmark tool behind the performance tests. It can be pointed at any local Bazel
workspace directly:

```sh
bazel run //tools/measure -- /path/to/project -l java,kotlin -r 3
```

It measures against a fresh output base in a temporary directory, shutting the server down
before every build so each repeat measures a cold analysis, and writes the textproto report to
stdout (or to `--report <file>`). Pass `--nobuild` to stop after the analysis phase, `-t` to
restrict the target patterns, and `--repo_cache <dir>` to reuse repository downloads between
invocations. `//tools/measure:benchmark` converts one or more reports into the JSON format
consumed by the benchmark chart.

See [`tools/measure/README.md`](tools/measure/README.md) for the full description of the
metrics, the report format and the `heap_analysis` rule.

### //tools/proto2json

Converts a textproto or binary proto into JSON, e.g. to inspect the aspect output with `jq`. The
proto is read from stdin (or `-i <file>`) and the JSON is written to stdout (or `-o <file>`):

```sh
bazel run //tools/proto2json -- -i bazel-bin/pkg/<hash>.lib.intellij-info.txt | jq '.deps[].target.label'
```

The message type defaults to `TestFixture` for `*.intellij-aspect-fixture` files and to
`TargetIdeInfo` otherwise, `-t/--type` selects any other message of the sdk or fixture protos.
The encoding is detected automatically, `-f/--format text|binary` forces one.
