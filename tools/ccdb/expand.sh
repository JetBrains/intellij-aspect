#!/bin/sh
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

# Fills in the paths of a compile_commands.json template that are only known during execution:
# the execution root and, for Apple toolchains, the Xcode paths. Has to run in the execution root.
#
# usage: expand.sh <template> <output> [<index> <xcode info>]...
#
# Every <xcode info> holds the Xcode environment resolved for one toolchain (see
# intellij_actions.expand_env). Its values replace the placeholders __BAZEL_XCODE_<name>_<index>__.

set -eu

template="$1"
output="$2"
shift 2

script="$(mktemp)"
trap 'rm -f "$script"' EXIT

# {EXECROOT} matches EXECROOT_PLACEHOLDER in //modules:compile_commands_info.bzl
printf 's|%s|%s|g\n' "{EXECROOT}" "$PWD" "__BAZEL_EXECUTION_ROOT__" "$PWD" > "$script"

while [ $# -gt 0 ]; do
  index="$1"
  file="$2"
  shift 2

  # the file holds <name>=<value> entries, each terminated by a null character
  tr '\000' '\n' < "$file" | while IFS='=' read -r name value; do
    printf 's|__BAZEL_XCODE_%s_%s__|%s|g\n' "$name" "$index" "$value"
  done >> "$script"
done

sed -f "$script" "$template" > "$output"
