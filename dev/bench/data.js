window.BENCHMARK_DATA = {
  "lastUpdate": 1797942917311,
  "repoUrl": "https://github.com/JetBrains/intellij-aspect",
  "entries": {
    "Memory Overhead": [
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "94eadc7ba03934d9ee6beb46f9387f1f3a548794",
          "message": "Add CI to measure heap overhead (#211)\n\n...to measure the aspect's overhead against 3 open source projects.",
          "timestamp": "2026-09-11T17:21:44+02:00",
          "tree_id": "262e1d4245322ca3b9e775a92be017a9114bca33",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/94eadc7ba03934d9ee6beb46f9387f1f3a548794"
        },
        "date": 1789141307589,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 121.19815668202764,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 78.87323943661971,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 121.02768887949802,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 258.52895148669796,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 218.21756225425952,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 258.57316911530137,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 113.35740072202165,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "94eadc7ba03934d9ee6beb46f9387f1f3a548794",
          "message": "Add CI to measure heap overhead (#211)\n\n...to measure the aspect's overhead against 3 open source projects.",
          "timestamp": "2026-09-11T17:21:44+02:00",
          "tree_id": "262e1d4245322ca3b9e775a92be017a9114bca33",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/94eadc7ba03934d9ee6beb46f9387f1f3a548794"
        },
        "date": 1789141793625,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 121.19815668202764,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 78.87323943661971,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 121.02768887949802,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 258.52895148669796,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 218.21756225425952,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 258.57316911530137,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 113.35740072202165,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 37.93774319066148,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 35.3125,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 39.56717577816545,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 35.24229074889868,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a40efcd5584b41c53a56c5487bb00c38b701a6c0",
          "message": "Bump protobuf from 35.1 to 36.1.bcr.1 (#182)\n\nBumps [protobuf](https://github.com/protocolbuffers/protobuf) from 35.1 to 36.1.bcr.1.\n- [Release notes](https://github.com/protocolbuffers/protobuf/releases)\n- [Commits](https://github.com/protocolbuffers/protobuf/commits)\n\n---\nupdated-dependencies:\n- dependency-name: protobuf\n  dependency-version: '36.0'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-14T14:16:20+02:00",
          "tree_id": "08ee77e52442e2123f14913346fc2050d2712a8b",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/a40efcd5584b41c53a56c5487bb00c38b701a6c0"
        },
        "date": 1789389374394,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 119.72477064220183,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 77.96610169491525,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 120.27905884433406,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 102.803738317757,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 258.3463338533541,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 218.717277486911,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 258.5868481023182,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 123.35766423357664,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 38.01169590643275,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 34.639498432601876,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 39.73200075630932,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 33.92070484581498,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "21be2feb5d7b4eee60117c0ce423e56dbf19973b",
          "message": "Update README.md (#215)",
          "timestamp": "2026-09-15T11:34:33+02:00",
          "tree_id": "9cc41dd676875f4b444bec63d88f8ecb6e8035a0",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/21be2feb5d7b4eee60117c0ce423e56dbf19973b"
        },
        "date": 1789465944628,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 119.72477064220183,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 77.96610169491525,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 120.27905884433406,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 102.803738317757,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 258.0343213728549,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 218.1937172774869,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 258.0268686589267,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 106.96864111498259,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 37.93774319066148,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 34.0625,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 39.3781197497047,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 35.24229074889868,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "9be9e58f206b66903c727c5687d94ad593f62933",
          "message": "Restrict each targets contribution to the output groups  (#212)\n\nDo not repeat files in the BUILD output group which are already included in the SYNC output group. This can save a measurable amount of memory overhead for specific projects.\n\nFurthermore, each target should only contribute its own required files and not the transitive closure, since the aspect walks the dependencies anyway.",
          "timestamp": "2026-09-15T15:48:44+02:00",
          "tree_id": "ccf17e8fd9ffd907ed71514e0c6ffe650427d2de",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/9be9e58f206b66903c727c5687d94ad593f62933"
        },
        "date": 1789481146428,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.97235023041475,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.49295774647888,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.1965245189566,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 108.65384615384615,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 260.7535321821036,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 220.78947368421052,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 260.9820413298728,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 118.7725631768953,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 34.89278752436647,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 32.23270440251572,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.23866434425927,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 29.130434782608695,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7f88744ca311e803806bece59a34efd1f3cac199",
          "message": "Bump rules_scala from 7.2.6 to 7.3.0 (#216)\n\nBumps [rules_scala](https://github.com/bazel-contrib/rules_scala) from 7.2.6 to 7.3.0.\n- [Release notes](https://github.com/bazel-contrib/rules_scala/releases)\n- [Commits](https://github.com/bazel-contrib/rules_scala/compare/v7.2.6...v7.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: rules_scala\n  dependency-version: 7.3.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-15T17:22:40+02:00",
          "tree_id": "cc31c15f4aa851aea692c80b600059d7235d6bb8",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/7f88744ca311e803806bece59a34efd1f3cac199"
        },
        "date": 1789486148099,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.97235023041475,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.49295774647888,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.1965245189566,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 108.65384615384615,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 260.7535321821036,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 220.78947368421052,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 260.9820413298728,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 118.7725631768953,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 34.89278752436647,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 32.23270440251572,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.23866434425927,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 29.130434782608695,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f91f7e1bf994091194d70c37d274ef768dbc0e72",
          "message": "Build test fixture with cc_false_toolchain (#214)\n\nSince the llvm toolchain is actually not required for most test fixture builds and adds a lot of IO overhead, test fixture builds can be speed up by using a hermetic stub toolchain.",
          "timestamp": "2026-09-16T08:39:33+02:00",
          "tree_id": "0d1e6a59be93f8d948007ebe39ca11af6ad94ed6",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/f91f7e1bf994091194d70c37d274ef768dbc0e72"
        },
        "date": 1789541030791,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.97235023041475,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.49295774647888,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.1965245189566,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 108.65384615384615,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 260.7535321821036,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 220.78947368421052,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 260.9820413298728,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 118.7725631768953,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f91f7e1bf994091194d70c37d274ef768dbc0e72",
          "message": "Build test fixture with cc_false_toolchain (#214)\n\nSince the llvm toolchain is actually not required for most test fixture builds and adds a lot of IO overhead, test fixture builds can be speed up by using a hermetic stub toolchain.",
          "timestamp": "2026-09-16T08:39:33+02:00",
          "tree_id": "0d1e6a59be93f8d948007ebe39ca11af6ad94ed6",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/f91f7e1bf994091194d70c37d274ef768dbc0e72"
        },
        "date": 1789543027673,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.97235023041475,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.49295774647888,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.1965245189566,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 108.65384615384615,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 260.7535321821036,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 220.78947368421052,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 260.9820413298728,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 118.7725631768953,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 34.89278752436647,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 32.23270440251572,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.23866434425927,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 29.130434782608695,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "194462+eugenezh@users.noreply.github.com",
            "name": "Evgeny Zhuravlev",
            "username": "eugenezh"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48ee6b564a97a25360111a669d1f394a198d0fec",
          "message": "Report the Kotlin stdlibs with the source jars their targets declare (#217)\n\n- provide full set of jars in the new KotlinTargetInfo.stdlib_jars attribute (binary- compile- and source- jars); read them from the JavaInfo.java_outputs 'JavaOutput' structure\n- later, on plugin side, for source jars discovery rely on data in stdlib_jars rather than expecting special jars naming (the \"-source\" name suffix)\n- A JavaInfo without java_outputs falls back to the compile jars, as\n  before.",
          "timestamp": "2026-09-16T10:18:09+02:00",
          "tree_id": "b356f14bd86c80834a061b706a0a72a76456b282",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/48ee6b564a97a25360111a669d1f394a198d0fec"
        },
        "date": 1789547757895,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 116.97247706422019,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.05633802816901,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.28084862742925,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 90.9090909090909,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 254.57364341085272,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 215.625,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 254.75278259093287,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 125,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 34.824902723735406,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 32.81004709576138,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.17057818132157,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 29.515418502202646,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f69e30192ddb87c97da2f9f4b7f853ae010e88d",
          "message": "Add CODEOWNERS file (#218)",
          "timestamp": "2026-09-16T11:45:02+02:00",
          "tree_id": "0a8eeb92fdefe76a8a35e69ac014ab87afe43421",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/0f69e30192ddb87c97da2f9f4b7f853ae010e88d"
        },
        "date": 1789552903092,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.43317972350232,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.12359550561798,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.45122004071527,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 111.53846153846155,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 260.12558869701724,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 218.7418086500655,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 260.3998891692789,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 107.5812274368231,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 34.69785575048733,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 32.1875,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.18461357983606,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 31.818181818181817,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c4eed814065644c75e3152dd188d64e3ea30261c",
          "message": "Add retries to heap analysis builds in CI (#219)\n\nSometimes project builds can fail to fetch a dependency even with the configured repository cache.",
          "timestamp": "2026-09-16T17:17:59+02:00",
          "tree_id": "501b17f7117ef9425544dca99b667a1e718b4967",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/c4eed814065644c75e3152dd188d64e3ea30261c"
        },
        "date": 1789572832071,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 115.52511415525115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 73.74301675977654,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.96348604090349,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 102.803738317757,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 254.88372093023256,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 216.015625,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 255.16852973841316,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 139.71119133574007,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 35.08771929824561,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 33.22834645669291,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.45298419145088,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 29.515418502202646,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d11bf990e0ad0d0326715cca9c2ca60b239403f5",
          "message": "jvm: Only build non-source resources (#220)",
          "timestamp": "2026-09-18T15:41:50+02:00",
          "tree_id": "09986f5a33890a605a9f00cf5cbd1d82897b2a20",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/d11bf990e0ad0d0326715cca9c2ca60b239403f5"
        },
        "date": 1789739737799,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 116.12903225806453,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.64788732394366,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 115.63171523707858,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 90.9090909090909,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 106.38629283489097,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 93.85620915032679,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 106.973942290704,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 95.35714285714286,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 34.43579766536965,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 32.28346456692913,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.078055252870165,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 29.130434782608695,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2107017bd851bb9feb5307de4b881c6cd0c85a5b",
          "message": "Add nomirror flag to measure tool (#221)\n\n...to deploy the aspect directly into the target project. Avoids unnecessary overhead and fixes issues with some repository rules.",
          "timestamp": "2026-09-21T09:55:46+02:00",
          "tree_id": "b8db4d5546ca49e0deb2a4aff9d13ef868f65878",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/2107017bd851bb9feb5307de4b881c6cd0c85a5b"
        },
        "date": 1789978450188,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 116.74418604651163,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.5042492917847,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.15400447131428,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.7338003502627,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.82997118155619,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.00529196145644,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 87.04453441295547,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 35.0293542074364,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 32.23270440251572,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.19813103952098,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 29.130434782608695,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3aa9f404d5c5416a86ca32d466a4690965d8a34f",
          "message": "Extend our performance tests to take different combinations of output groups into account (#222)\n\n* Performance measurement: report the groups requested\n\n* Allow configuring the outputgroups to be measured\n\n* Support heap_analysis tests requesting only some groups\n\n... so that we can more easily identify which part of our aspect\nis causing the overhead. It also allows us to estimate the cost of\nvarious use cases.\n\n* Exted //testing/tests/perf/... tests to full matrix of use cases\n\n... by requesting different output groups. In this way, we can keep\nan overview of how resource usage for those use cases developped\nover time. It also allows us to more easily identify the part of\nour aspect that causes unreasonable overhead.",
          "timestamp": "2026-09-21T12:51:55+02:00",
          "tree_id": "c51d8fc441dee6c40d1ed04b266bf1b1d6791dec",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/3aa9f404d5c5416a86ca32d466a4690965d8a34f"
        },
        "date": 1789988996205,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.42045454545455,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.33900130234012,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.8881118881119,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.11815561959655,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.09875912739386,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 102.8,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 34.833659491193735,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 32.436708860759495,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.2053432488144,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 35.714285714285715,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0df7935c45e8535dcbc5763c7d714dd2b4da466a",
          "message": "Add and use utility functions for restricting to sources or non-sources (#224)\n\n* Add utility functions for more easily constructing depset from sources or non-sources\n\n* Simplify output-group desccription\n\n... using the new utility functions. This change is designed to be\na no-op refactoring; the decission on when to add the sources to the\nSYNC output group or not is left for follow-up discussion and PRs.",
          "timestamp": "2026-09-21T14:45:53+02:00",
          "tree_id": "a819c0a777a068ee60b25d36064f2709e503c3dc",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/0df7935c45e8535dcbc5763c7d714dd2b4da466a"
        },
        "date": 1789995968439,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 73.52112676056338,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.438877813615,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 101.92307692307692,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 108.79310344827586,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 94.19263456090651,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 109.2739119670548,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 96,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 35.0293542074364,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 31.92488262910798,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.1321121583379,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 37.38317757009346,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9da3e08d83cc6437c6967e108ece330dc8fe77c9",
          "message": "Update Bazel 8 version to 8.8.0 (#223)",
          "timestamp": "2026-09-21T15:40:26+02:00",
          "tree_id": "e252825e46889c9a298861ead1ea4504ade9e180",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/9da3e08d83cc6437c6967e108ece330dc8fe77c9"
        },
        "date": 1789998918709,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.29378531073446,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.03683533614088,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 113.38028169014085,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.96969696969697,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 113.63059346574474,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 98.38056680161942,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 34.765625,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 32.18210361067504,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.087560848785316,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 29.130434782608695,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dec43890164ae71da3740e92b2a5a19cdfca0d90",
          "message": "Benchmark workflow: include all flavours of syncing (#225)",
          "timestamp": "2026-09-21T15:47:33+02:00",
          "tree_id": "5e9b450b99706d37ac5c9b1597ff300c347e3194",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/dec43890164ae71da3740e92b2a5a19cdfca0d90"
        },
        "date": 1790000005820,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.95348837209302,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.86363636363636,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.50366809260244,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 99.03846153846155,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.454545454545457,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.4775349764468,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 37,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.07082152974505,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.1276629930691,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 113.4020618556701,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.83012259194396,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.24137931034483,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.78804285511416,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.38056680161942,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.54305799648506,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.429394812680115,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.55925606679363,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 41.66666666666667,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.28070175438596,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.40287769784173,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.76169484895942,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 104.91803278688525,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30.58823529411765,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.94348508634223,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.961130361244138,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 28.125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 16.2426614481409,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 14.533965244865717,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 16.488929110566065,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.73913043478261,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 35.294117647058826,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 32.6530612244898,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.540450999139715,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 32.158590308370044,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "f7fd500c3648e3d960d6ae7ff2a6a73717044527",
          "message": "Add artifact_location.from_files to convert lists of files (#226)\n\n* Add artifact_location.from_files to convert lists of files\n\n* fixed kotlin_info",
          "timestamp": "2026-09-22T09:28:59+02:00",
          "tree_id": "8c139cad425b6d69c351be9360926d933e9a3c50",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/f7fd500c3648e3d960d6ae7ff2a6a73717044527"
        },
        "date": 1790063028771,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 115.42056074766356,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.29545454545455,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.41308176804125,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 104,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.22792022792023,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.2849767962943,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 31.73076923076923,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.06837606837607,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.12938487273136,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 113.99999999999999,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.63176265270506,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.52873563218391,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.4222296710835,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 89.60000000000001,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.501742160278745,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.189655172413794,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.67497548005526,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.24305555555556,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.70200573065902,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 110.63676842451432,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 102.8,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30.2734375,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 29.58860759493671,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.79782803366354,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 31.25,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 15.851272015655576,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.971742543171114,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.913128751898848,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.894273127753303,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 35.0293542074364,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 31.39717425431711,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.253657254924626,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 27.82608695652174,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "afff3b5308862734c4efd6bccd2b59147ac91b0d",
          "message": "Bump buildifier_prebuilt from 8.5.1.4 to 10.0.1 (#229)\n\nBumps [buildifier_prebuilt](https://github.com/keith/buildifier-prebuilt) from 8.5.1.4 to 10.0.1.\n- [Release notes](https://github.com/keith/buildifier-prebuilt/releases)\n- [Commits](https://github.com/keith/buildifier-prebuilt/compare/8.5.1.4...10.0.1)\n\n---\nupdated-dependencies:\n- dependency-name: buildifier_prebuilt\n  dependency-version: 10.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-22T09:29:57+02:00",
          "tree_id": "f5480afeb580ab288fc67552dc1b4024b700599c",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/afff3b5308862734c4efd6bccd2b59147ac91b0d"
        },
        "date": 1790063933200,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 115.42056074766356,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.29545454545455,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.86549945591788,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 86.91588785046729,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.22792022792023,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.2849767962943,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 31.73076923076923,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.13636363636364,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.6214396020834,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 101.92307692307692,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.7328646748682,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.20809248554913,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.1694231075575,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 97.16599190283401,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.67595818815331,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.95128939828081,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.65548578699837,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 35.22267206477733,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.3240418118467,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.55667144906744,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.91860622369589,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 104.0485829959514,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30.528375733855185,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 29.11392405063291,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 32.05652785942649,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.431718061674008,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 15.851272015655576,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.971742543171114,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.913128751898848,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.894273127753303,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 34.765625,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 32.33908948194662,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.18568009602794,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 31.25,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "879f9708d01325c3828c28c04bdbd789f12a4df7",
          "message": "Bump protobuf from 36.1.bcr.1 to 36.2 (#231)\n\nBumps [protobuf](https://github.com/protocolbuffers/protobuf) from 36.1.bcr.1 to 36.2.\n- [Release notes](https://github.com/protocolbuffers/protobuf/releases)\n- [Commits](https://github.com/protocolbuffers/protobuf/commits/v36.2)\n\n---\nupdated-dependencies:\n- dependency-name: protobuf\n  dependency-version: '36.2'\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-22T12:12:49+02:00",
          "tree_id": "0a61bdf55baef01e86c8e9269b270c9adcad1fcd",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/879f9708d01325c3828c28c04bdbd789f12a4df7"
        },
        "date": 1790072871025,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.95348837209302,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 74.14772727272727,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.18450871041281,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 93.45794392523365,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.81395348837209,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.200337462774556,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.57943925233645,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.32504851287626,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 93.45794392523365,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.46853146853145,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.09770114942529,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.34159422235369,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 36.896551724137936,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 31.48936170212766,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 36.92323097265467,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.43478260869566,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.70815450643777,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 110.90616152129151,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 99.60629921259843,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30.919765166340508,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 29.33753943217666,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 32.06958366401763,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 27.75330396475771,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 16.046966731898237,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 14.84992101105845,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 16.27542177028416,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.537444933920703,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 34.765625,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 32.859399684044234,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.04878022870878,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 24.782608695652176,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "757f4fa509772fd4dec4339b8ba90dc9400e3c9e",
          "message": "Protobuf: increase range of tested versions (#234)",
          "timestamp": "2026-09-22T16:39:51+02:00",
          "tree_id": "761d50c92e8dbe1885b1b86c3f93e4022e08927e",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/757f4fa509772fd4dec4339b8ba90dc9400e3c9e"
        },
        "date": 1790089059434,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 115.34883720930233,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.57954545454545,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.4805430974609,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 105.76923076923077,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.81395348837209,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.200337462774556,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.57943925233645,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.75700934579439,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.56818181818183,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.96770412986773,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 66.66666666666666,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.90861159929702,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.4971098265896,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.43625048440857,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 97.6,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 36.896551724137936,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 31.48936170212766,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 36.92323097265467,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.39861351819758,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.58404558404558,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.30318019760705,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 104,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30.784313725490197,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 29.08805031446541,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 32.15549825110206,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 16.046966731898237,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 14.84992101105845,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 16.27542177028416,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.537444933920703,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 35.0293542074364,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 32.70142180094787,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.355759551951024,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 32.589285714285715,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "40124a44177192341bd53c4f2fc3015bbf19303b",
          "message": "Document output groups in README (#236)",
          "timestamp": "2026-09-22T16:49:31+02:00",
          "tree_id": "5663fd663a53e472b367215729eaf8d619f6b435",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/40124a44177192341bd53c4f2fc3015bbf19303b"
        },
        "date": 1790090039237,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.95327102803739,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.29545454545455,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.03482757960121,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 95.1923076923077,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.81395348837209,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.200337462774556,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.57943925233645,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.64788732394366,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.65826723004209,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 99.03846153846155,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 108.27464788732395,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.36219336219335,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.7541511574402,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.8,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 36.896551724137936,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 31.48936170212766,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 36.92323097265467,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.43432574430823,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.12230215827337,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 113.15943919157503,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 104,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30.724070450097845,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.683385579937305,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.82108324258566,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 32.589285714285715,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 16.046966731898237,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 14.84992101105845,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 16.27542177028416,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.537444933920703,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 35.0293542074364,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 31.240188383045524,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.01547367727835,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 31.25,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "99f05f432bbf831beea5028e8a5cfe60bfd74f57",
          "message": "Switch to larger Windows runner (#235)",
          "timestamp": "2026-09-22T18:26:52+02:00",
          "tree_id": "1e59c2e1d6ad8dc24e6db471967381c15e9bd439",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/99f05f432bbf831beea5028e8a5cfe60bfd74f57"
        },
        "date": 1790095537338,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.48837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.08781869688386,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.43082325820748,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.81395348837209,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.200337462774556,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.57943925233645,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 116.74418604651163,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.3541076487252,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.86988740391466,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 88.18181818181819,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.7391304347826,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.83381088825216,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.35573038929829,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 96.8503937007874,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 36.896551724137936,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 31.48936170212766,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 36.92323097265467,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.34380453752182,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.40287769784173,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.69042213586184,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 100.4,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30.724070450097845,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.930817610062892,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.89525426040048,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 29.464285714285715,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 16.046966731898237,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 14.84992101105845,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 16.27542177028416,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.537444933920703,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 34.24657534246575,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 33.22784810126582,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.228461989705565,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 29.515418502202646,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "778c9c729427ebb6c6e5a8937d2cde013f9d7c98",
          "message": "Bump rules_kotlin from 2.4.10 to 2.4.20 (#232)\n\nBumps [rules_kotlin](https://github.com/bazel-contrib/rules_kotlin) from 2.4.10 to 2.4.20.\n- [Release notes](https://github.com/bazel-contrib/rules_kotlin/releases)\n- [Changelog](https://github.com/bazel-contrib/rules_kotlin/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/bazel-contrib/rules_kotlin/compare/v2.4.10...v2.4.20)\n\n---\nupdated-dependencies:\n- dependency-name: rules_kotlin\n  dependency-version: 2.4.20\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-23T09:41:50+02:00",
          "tree_id": "1b4947d2c8a364e7f32410c4a078be51ebf554a4",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/778c9c729427ebb6c6e5a8937d2cde013f9d7c98"
        },
        "date": 1790150504991,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.41860465116278,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 74.43181818181817,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.52314779926091,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 90.9090909090909,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.113314447592067,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.448589362781874,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.61538461538461,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.13636363636364,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.45044019500115,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 84.21052631578947,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.54385964912281,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.65129682997119,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.49291235921208,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.8,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 40.316901408450704,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.71757925072046,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 40.047608704350054,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.6,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.99476439790577,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.12068965517241,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.23487171546714,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 99.60629921259843,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30.078125,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.482003129890455,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.97209544145657,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 16.2426614481409,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 14.98422712933754,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 16.271198640312853,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.13215859030837,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 35.22504892367906,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 32.23270440251572,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.17973343131336,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 29.130434782608695,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3e10b209cc4bb61e82dc28e99c6fa69d87ef70c1",
          "message": "Add buildbarn-remote-execution as performance test project (#237)\n\n* Add buildbarn remote execution as a performance test project\n\n... to have at least one (albeit quite small) real-world go project\nwe measure the overhead of our setup.\n\n* Include bbremote in our routine perf measurements",
          "timestamp": "2026-09-23T15:04:22+02:00",
          "tree_id": "f1f15595b0efd72017586b7ea2cc2502b082cb70",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/3e10b209cc4bb61e82dc28e99c6fa69d87ef70c1"
        },
        "date": 1790169849641,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.41860465116278,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.37110481586402,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.85549881676,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 107,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.113314447592067,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.448589362781874,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.61538461538461,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.3541076487252,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.67334100906899,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 105.76923076923077,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.281646427832314,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.117647058823529,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.427609427609427,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.461340639534189,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.810650887573964,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.202702702702704,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.69828973219313,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.74912891986064,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.82209469153516,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.12414102776857,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 92.91338582677166,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 40.316901408450704,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.71757925072046,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 40.047608704350054,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.6,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.13043478260869,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.99427753934192,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.38987374331202,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 106.55737704918033,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30.528375733855185,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.94348508634223,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.932475867135203,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 30.454545454545457,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 16.2426614481409,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 14.98422712933754,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 16.271198640312853,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.13215859030837,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 34.90196078431372,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 31.60377358490566,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.348148331698624,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 32.589285714285715,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d215371c65c106f6fdb571ad0fff3a8f03fc15bd",
          "message": "Bump rules_cc from 0.2.22 to 0.2.25 (#230)\n\nBumps [rules_cc](https://github.com/bazelbuild/rules_cc) from 0.2.22 to 0.2.25.\n- [Release notes](https://github.com/bazelbuild/rules_cc/releases)\n- [Commits](https://github.com/bazelbuild/rules_cc/compare/0.2.22...0.2.25)\n\n---\nupdated-dependencies:\n- dependency-name: rules_cc\n  dependency-version: 0.2.25\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T07:59:35+02:00",
          "tree_id": "95de501dd84af6ae758f7801282b7cdfb8f9da9e",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/d215371c65c106f6fdb571ad0fff3a8f03fc15bd"
        },
        "date": 1790230587305,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 115.42056074766356,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 74.43181818181817,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.85911623437384,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 110.00000000000001,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.113314447592067,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.448589362781874,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.61538461538461,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.13636363636364,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.56229251964578,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 113.99999999999999,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.33564323847336,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 4.444444444444445,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.117647058823529,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.427609427609427,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.461340639534189,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.151515151515152,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.3365468060406,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 18.88888888888889,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.74912891986064,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.27324749642347,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.24653804699066,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 90.6614785992218,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 40.316901408450704,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.71757925072046,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 40.047608704350054,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.6,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.3240418118467,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.4131994261119,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.59515757625209,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 102.42914979757086,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30.784313725490197,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.57142857142857,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 32.10630454711231,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 29.515418502202646,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 16.2426614481409,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 14.98422712933754,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 16.271198640312853,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.13215859030837,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 35.09803921568627,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 33.175355450236964,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.471084686518175,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 31.818181818181817,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "839c90db3e6ca8332d475aa300367403be1377df",
          "message": "Pad partial versions (#233)\n\n...such as \"8\" to a full (major, minor, patch) triple. Starlark compares tuples element-wise and treats a shorter prefix as smaller, so (8,) < (8, 0, 0) would hold.",
          "timestamp": "2026-09-24T07:59:50+02:00",
          "tree_id": "ce361e690b8b2c67679859ca95f750c56aa07eda",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/839c90db3e6ca8332d475aa300367403be1377df"
        },
        "date": 1790231650667,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.95348837209302,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.93767705382436,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.73409849185173,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 93.45794392523365,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.43661971830986,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.38103448868569,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 38.46153846153847,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.20396600566572,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.94988652620427,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.513513513513514,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.477449681033416,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 10.638297872340425,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.792899408284024,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.16949152542373,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.522806403662342,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.218934911242602,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.202702702702704,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 27.70041205151331,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.18038528896672,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.36219336219335,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.79345800169634,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 94.8,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.501742160278745,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.95128939828081,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.44654697834837,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 31.1284046692607,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.14982578397212,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.4080459770115,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.68589777084621,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 102.42914979757086,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30.980392156862745,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 29.58860759493671,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 32.16913755203032,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25.11013215859031,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 16.2426614481409,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 14.960629921259844,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 16.33449062126525,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 8.81057268722467,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 35.09803921568627,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 32.18210361067504,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 36.404635563080376,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 32.17391304347826,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1e80e4417663cc9821561294a5199f2649135be",
          "message": "Bump minimum Bazel version for toolchains aspects to 9 (#238)\n\n...due to native crashes caused by toolchains aspects on Bazel 8.",
          "timestamp": "2026-09-24T09:41:46+02:00",
          "tree_id": "2b13fad71f41ccd158b7af542988bf6b48c803d6",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/c1e80e4417663cc9821561294a5199f2649135be"
        },
        "date": 1790236771713,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.95327102803739,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 74.14772727272727,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.0943179849409,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 81.81818181818183,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 116.74418604651163,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.06837606837607,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.87200754972224,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 94.54545454545455,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.794612794612794,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.256695909197916,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.472972972972974,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.505831723615618,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 19.19191919191919,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.537317407440078,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.28272251308901,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.96556671449068,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.68039496793449,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 88.66396761133603,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.473684210526315,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.38129496402878,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.69168101435023,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.82024432809774,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.41547277936962,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.16406557818269,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 86.4,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.57142857142857,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 26.447574334898277,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 29.832366902178777,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.431718061674008,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.090019569471623,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.695924764890282,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.205328438651978,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 33.07240704500978,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 30.51643192488263,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 34.34579728077708,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 29.130434782608695,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3869f11560063de9b6621e1483e9b7fc923592ac",
          "message": "Update and pin Maven dependencies (#240)",
          "timestamp": "2026-09-24T11:22:30+02:00",
          "tree_id": "2f13fa7555806a81b807769ee44944565703c315",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/3869f11560063de9b6621e1483e9b7fc923592ac"
        },
        "date": 1790242756589,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.95348837209302,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.3943661971831,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.49701631622371,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 88.18181818181819,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.81395348837209,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.8300283286119,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.19827340525659,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 30.8411214953271,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.69158878504673,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.42045454545455,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.65825113468875,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.457912457912458,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.483620650702644,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 26.666666666666668,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.121621621621621,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.215876560215927,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 3.1914893617021276,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.76510067114094,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 29.005594210475984,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 10.638297872340425,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.28272251308901,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.1090387374462,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.63634097124304,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 101.21457489878543,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.54305799648506,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.910533910533914,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.632758356914486,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 32.677165354330704,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.36363636363636,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.83931133428982,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.56202703669005,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 99.60629921259843,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.3203125,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 26.76056338028169,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 29.930016796905807,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.431718061674008,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.50980392156863,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.539184952978054,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.420349682825737,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.13215859030837,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 32.68101761252446,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 30.250783699059564,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 34.032218319032815,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 26.785714285714285,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1da36626b4df4d195968ded5c9753aa327676f86",
          "message": "config: do not mix tabs and spaces (#242)\n\nInstead indent everything with two spaces.",
          "timestamp": "2026-09-25T10:01:10+02:00",
          "tree_id": "6e33c703afa5e73b2963921b404a72665b657142",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/1da36626b4df4d195968ded5c9753aa327676f86"
        },
        "date": 1790324438443,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.88888888888889,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.37110481586402,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.55887322938523,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 107,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.113314447592067,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.278033795564966,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 30.8411214953271,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.87602574128866,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 90.9090909090909,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.076923076923077,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.52361695187026,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.117647058823529,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.472972972972974,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.477650731452787,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.810650887573964,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.915254237288137,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.80461405173979,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 25,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.44599303135888,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.67241379310344,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.9388944516645,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 96.8503937007874,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.64912280701755,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 34.104046242774565,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.656959355703634,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 39.34426229508197,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.69284467713787,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 93.96551724137932,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.12365503792255,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 88.25910931174089,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.767123287671232,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.322784810126585,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.283799142461426,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25.90909090909091,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.117647058823529,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.71585557299843,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.361521591694693,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 32.87671232876712,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 30.50314465408805,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 34.35492574325196,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 30.837004405286343,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5b08cdf0f02b0a6d4eae9bc96cc7b64a4ac3cd48",
          "message": "Add String value for the name of the only aspect (#241)\n\nFor performance reasons, we will not switch back to using many apsects.\nTherefore, export a value for the only aspect to be used, allowing a slow\nmigration to a less involved API (#187).",
          "timestamp": "2026-09-25T12:58:57+02:00",
          "tree_id": "b1a134d562ab2ffa9e04368f80c2c1a5824067d4",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/5b08cdf0f02b0a6d4eae9bc96cc7b64a4ac3cd48"
        },
        "date": 1790334974798,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.95348837209302,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.86363636363636,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.89661821719454,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.454545454545457,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.473105873343854,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 40,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.85227272727273,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.56955099235897,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 90.35087719298247,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 14.285714285714285,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.574992369304212,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.764309764309765,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 13.847112552963504,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 3.1914893617021276,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.527027027027026,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.91113730570144,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.37261698440207,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.44079885877318,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 105.79420948813194,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.38056680161942,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.501742160278745,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.664756446991404,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.46582579395268,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 113.88400702987698,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.83549783549783,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 114.34122396379874,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 101.6,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.57142857142857,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 26.687598116169546,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.032745916939145,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 22.026431718061673,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.090019569471623,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.71585557299843,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.27169461137017,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 15.454545454545453,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 33.13725490196078,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 31.230283911671926,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 34.26197378179451,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 31.25,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "94d2c1116f1e2b10df0d0e4d2a18e9f2f4e90ce0",
          "message": "Update latest dependencies used for testing (#239)",
          "timestamp": "2026-09-25T14:58:31+02:00",
          "tree_id": "e658cdfb1148743e34ec16aba5a5b085fccb4019",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/94d2c1116f1e2b10df0d0e4d2a18e9f2f4e90ce0"
        },
        "date": 1790342274768,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 115.42056074766356,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.23943661971832,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.88606905976712,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 93.45794392523365,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.101123595505616,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.46974038089652,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 38.46153846153847,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.75700934579439,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.56818181818183,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.73060406967075,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 79.48717948717949,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.204837884657852,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.792899408284024,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.312617222947873,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 19.594594594594593,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.720227888898776,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.70577933450087,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.95977011494253,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.28432418108878,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 94.8,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.917975567190226,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.33333333333333,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.73269338817302,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 34.8,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.36363636363636,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.12068965517241,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.72515903178922,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 101.6,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.627450980392155,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 26.687598116169546,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.50209505292294,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 29.09090909090909,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.285714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.695924764890282,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.34673904619771,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.13215859030837,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 33.33333333333333,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 30.660377358490564,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 34.40987092951949,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 27.82608695652174,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "10c691ca7060892a03712a11f825307072b6a817",
          "message": "Collect all_files from cc toolchains  (#227)\n\nCollects files report by the cc toolchain to the appropriate output groups and serializes them to CToolchainIdeInfo.all_files, such that they can be processed by the plugin later on.",
          "timestamp": "2026-09-28T14:25:52+02:00",
          "tree_id": "7ed2039a6f10f4ca25952abe7ade3f212cf0d2ee",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/10c691ca7060892a03712a11f825307072b6a817"
        },
        "date": 1790599557223,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.48598130841121,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.52124645892351,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.86790242944586,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 110.00000000000001,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 36.27906976744186,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.8300283286119,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.36321710973632,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 20.175438596491226,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.2840909090909,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.59791147564627,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.57092577427794,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 22.988505747126435,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.830508474576272,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.137339805035392,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 28.994082840236686,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.151515151515152,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.86225330670592,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.5306479859895,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.36219336219335,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.04652387363518,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 104.91803278688525,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.98601398601399,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.85509325681492,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.832450687435184,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 39.27125506072874,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.82024432809774,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.97701149425288,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.58739558567517,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 105.26315789473684,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.962818003913892,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.760252365930597,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.123063597536447,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 27.27272727272727,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.481409001956946,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.029827315541601,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.615867404471228,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.215859030837004,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.51859099804304,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 151.88087774294672,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.57133091583208,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 164.31718061674007,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "83f3df2cbd814b277418b0e3aedd9cb706a14c35",
          "message": "Drop java home and fallback of python interpreter to interpreter_path (#243)\n\n* Remove depreacted JavaToochainInfo.{,boot_classpath_}java_home\n\n... now that all usages are removed.\n\n* pyton: drop fallback of interpreter to interpreter_path\n\n... as this happens already in the plugin.\n\n* Drop deprecated and no longer used artifact_location.from_execpath_do_not_use",
          "timestamp": "2026-09-28T16:15:36+02:00",
          "tree_id": "e8df10840f57e5b24a1b1435ed00e1a086ecddd1",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/83f3df2cbd814b277418b0e3aedd9cb706a14c35"
        },
        "date": 1790606380227,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 115.42056074766356,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 74.14772727272727,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.09049254692083,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 94.54545454545455,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.51282051282051,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.86407661447481,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 38.46153846153847,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.78753541076487,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.19321286167069,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 93.45794392523365,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.554183366707456,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.16949152542373,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.160055012582223,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 8.045977011494253,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.54054054054054,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.82076213375852,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.993006993007,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.5179856115108,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.98252361584505,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 89.06882591093117,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 36.96027633851468,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 31.818181818181817,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 37.191672656218586,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 32.677165354330704,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.60945709281962,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.12230215827337,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 113.04906267541719,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 104.0485829959514,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.215686274509807,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.044025157232703,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.438716683338157,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25.11013215859031,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.481409001956946,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.744075829383887,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.736762290448214,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 8.928571428571429,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 184.7358121330724,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 151.41509433962264,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.34834187868924,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 156.69642857142858,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ebe3b5b8bcc016c03184b84f9aaea9402cc75a7",
          "message": "Drop deprecated and no longer used Aspects enum (#244)\n\nFixes #187",
          "timestamp": "2026-09-28T17:49:01+02:00",
          "tree_id": "6c5fe023df3c2b149698126905b4e88aa1de941d",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/5ebe3b5b8bcc016c03184b84f9aaea9402cc75a7"
        },
        "date": 1790611716777,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 115.42056074766356,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.80453257790369,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.33771754110928,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 99.03846153846155,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.81395348837209,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.396600566572236,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.32829638811339,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 27.27272727272727,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.69158878504673,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.42372881355932,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.98151272767072,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 90.35087719298247,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 16.89189189189189,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.634582793029757,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.904761904761903,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.117647058823529,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.818168328803495,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 4.444444444444445,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.54054054054054,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.69978375788814,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 23.809523809523807,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.55555555555556,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.41630901287554,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.01566601802308,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 90.4,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 37.177280550774526,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 31.818181818181817,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 37.00241545182602,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 31.496062992125985,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.10526315789473,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.11399711399712,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.52724133551682,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 101.6,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.962818003913892,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.075709779179807,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.27549247742465,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 27.27272727272727,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.090019569471623,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.249211356466878,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.275323111163127,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 8.695652173913043,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 184.54011741682973,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 151.57232704402517,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.47184060630423,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 160.8695652173913,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "681a6a78dad22cd6ce77890d72a1f9b9c5406b6c",
          "message": "Bump buildifier_prebuilt from 10.0.1 to 10.1.0 (#245)\n\nBumps [buildifier_prebuilt](https://github.com/keith/buildifier-prebuilt) from 10.0.1 to 10.1.0.\n- [Release notes](https://github.com/keith/buildifier-prebuilt/releases)\n- [Commits](https://github.com/keith/buildifier-prebuilt/compare/10.0.1...10.1.0)\n\n---\nupdated-dependencies:\n- dependency-name: buildifier_prebuilt\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-29T14:14:36+02:00",
          "tree_id": "51c071020531322cffa6e4c22a00c32c7700bbcd",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/681a6a78dad22cd6ce77890d72a1f9b9c5406b6c"
        },
        "date": 1790685131114,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.41860465116278,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.57954545454545,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.28098330111109,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 99.03846153846155,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.168275077285934,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 31.73076923076923,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.22096317280453,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.47775414538457,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 87.27272727272727,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.52941176470588,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.162162162162163,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.68821339116545,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 26.436781609195403,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 12.941176470588237,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.508474576271185,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.228293818977262,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 15.476190476190476,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 26.47058823529412,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.965986394557824,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.371922288561542,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 3.1914893617021276,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.98080279232111,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.39598278335724,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.34044816247092,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.7434554973822,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.04597701149425,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.79463470633137,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.28070175438596,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.54178674351584,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.78727824318105,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.7109375,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 26.373626373626376,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 29.935020871290458,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.677103718199607,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.954186413902052,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.650844648606952,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.215859030837004,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.8884540117417,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 154.1139240506329,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.9119959898738,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 164.31718061674007,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a62607ac7eb53ba636d6e817117120501c84aced",
          "message": "Bump rules_python from 2.3.3 to 2.3.4 (#246)\n\nBumps [rules_python](https://github.com/bazel-contrib/rules_python) from 2.3.3 to 2.3.4.\n- [Release notes](https://github.com/bazel-contrib/rules_python/releases)\n- [Changelog](https://github.com/bazel-contrib/rules_python/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/bazel-contrib/rules_python/compare/2.3.3...2.3.4)\n\n---\nupdated-dependencies:\n- dependency-name: rules_python\n  dependency-version: 2.3.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-29T17:43:57+02:00",
          "tree_id": "25593d163c1bffd9a8f7c99ebcbb58c4185a6ef8",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/a62607ac7eb53ba636d6e817117120501c84aced"
        },
        "date": 1790697902582,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.95348837209302,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.44632768361582,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.29536408730611,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 90.9090909090909,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.168275077285934,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 31.73076923076923,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.69158878504673,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.36619718309859,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.53383893015493,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 90.9090909090909,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 14.334470989761092,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.577164766828023,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 12.941176470588237,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.508474576271185,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.228293818977262,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 15.476190476190476,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.151515151515152,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.52592363667225,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.71929824561404,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.25251076040172,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.13221290166814,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 92.21789883268482,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.7434554973822,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.04597701149425,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.79463470633137,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.36363636363636,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.98278335724534,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.97558355441133,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 105.26315789473684,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.57142857142857,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.472527472527474,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.428428386570783,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.785714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.677103718199607,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.954186413902052,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.650844648606952,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.215859030837004,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.49706457925637,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.19435736677116,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.9686282139835,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 175.9090909090909,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e86f5f8f82a1b17977250c5dc3546c392ad7173e",
          "message": "Propagate Xcode info over multiple edges  (#247)\n\nThe previous assumption was that the Xcode information is a direct dependency of the cc toolchain, however this is not the case when using the generated toolchain by the apple_support rules.",
          "timestamp": "2026-09-29T18:18:50+02:00",
          "tree_id": "d84335033318deafffc5b815f64aef54ec518606",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/e86f5f8f82a1b17977250c5dc3546c392ad7173e"
        },
        "date": 1790699724475,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.41860465116278,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.37110481586402,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.2043086746418,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 90.65420560747664,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 34.883720930232556,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 23.863636363636363,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.81541873485598,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 19.65811965811966,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.92877492877493,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.54368577396296,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 87.71929824561403,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.794612794612794,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.48028428274919,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 8.045977011494253,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.204081632653061,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.451474925982158,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.527027027027026,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.7757679014075,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.90861159929702,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.64161849710982,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.45019153214153,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 97.6,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 37.913043478260875,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.664756446991404,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.03634146630076,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.53846153846155,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.54676258992806,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.76021713640185,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 96.10894941634241,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.962818003913892,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.689873417721518,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.34313514367585,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 22.026431718061673,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.481409001956946,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.558869701726843,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.4538537631683,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.732142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.66666666666666,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 151.81102362204723,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.84528386706853,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 162.9955947136564,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "274481315+jetbrains-air[bot]@users.noreply.github.com",
            "name": "jetbrains-air[bot]",
            "username": "jetbrains-air[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89a99763124fcb549607def1b47c67e9bb71d8db",
          "message": "Bump maven dependencies (#248)\n\n- com.google.guava:guava: 33.7.1-jre -> 33.7.2-jre\n\nProduced by Air Automations. Name: Bump Maven Dependencies / Run: https://air.jetbrains.cloud/org/05cf1a7f-6ab5-713b-abd3-29d0c8a05e2d/automations/b06351af-1cef-4e3f-97a9-b63d18344d99?run=06803792-16dd-4483-ae77-347e78c96a96\n\nCo-authored-by: Air <noreply@air.dev>\nCo-authored-by: Claude Opus 5.5 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-09-30T11:57:46+02:00",
          "tree_id": "863fc9680513406b724ada15249f326597b29d7d",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/89a99763124fcb549607def1b47c67e9bb71d8db"
        },
        "date": 1790763413772,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.01869158878503,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.67605633802818,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.0475288399124,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 93.45794392523365,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 34.883720930232556,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 23.863636363636363,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.81541873485598,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 19.65811965811966,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 116.74418604651163,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.85227272727273,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.15469149900632,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 101.92307692307692,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.794612794612794,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.48028428274919,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 8.045977011494253,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.764309764309765,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.191975755854585,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.54054054054054,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.80856768206329,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 26.436781609195403,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.26086956521739,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.53945480631278,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.87686481016527,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 97.6,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 37.913043478260875,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.664756446991404,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.03634146630076,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.34380453752182,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.70200573065902,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.57527241827869,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 102.8,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.767123287671232,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.27272727272727,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.4656480059154,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 24.782608695652176,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.481409001956946,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.558869701726843,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.4538537631683,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.732142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.8884540117417,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.03761755485894,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.2315488542394,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 161.67400881057267,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "justin.kaeser@jetbrains.com",
            "name": "Justin Kaeser",
            "username": "jastice"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4159cda1f4002231787b3ad21ac0dedd8f7b03c0",
          "message": "Read target metadata without Reader buffers (#249)\n\nPass decoded UTF-8 text directly to TextFormat. Removes is the growing StringBuilder and adds a byte[] copy of the file, so the memory used at peak is about the same. A speedup is plausible.",
          "timestamp": "2026-10-01T20:34:41+02:00",
          "tree_id": "ff4262d4e4c8070addabaebe42c74f58fbd33f49",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/4159cda1f4002231787b3ad21ac0dedd8f7b03c0"
        },
        "date": 1790880888411,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 115.42056074766356,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 74.14772727272727,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.38410203842054,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 113.99999999999999,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 34.883720930232556,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 23.863636363636363,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.81541873485598,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 19.65811965811966,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.2840909090909,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.30119750796742,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.794612794612794,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.48028428274919,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 8.045977011494253,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 12.941176470588237,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.45945945945946,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 13.563263863173558,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 17.5,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.151515151515152,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.2710155021989,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 26.666666666666668,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.16783216783216,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.52873563218391,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.67123698336307,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 96.39999999999999,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 37.913043478260875,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.664756446991404,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.03634146630076,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.63157894736841,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.54689754689755,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.99000515508912,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.411764705882355,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.322784810126585,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.473707605687615,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 18.94273127753304,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.481409001956946,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.558869701726843,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.4538537631683,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.732142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.09803921568627,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 153.1645569620253,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.65283780425327,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 160.26785714285714,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7219c45893cd8cc723776dcbb7d3c0870486a55b",
          "message": "Bump aspect_rules_lint from 2.9.0 to 2.9.1 (#252)\n\nBumps [aspect_rules_lint](https://github.com/aspect-build/rules_lint) from 2.9.0 to 2.9.1.\n- [Release notes](https://github.com/aspect-build/rules_lint/releases)\n- [Commits](https://github.com/aspect-build/rules_lint/compare/v2.9.0...v2.9.1)\n\n---\nupdated-dependencies:\n- dependency-name: aspect_rules_lint\n  dependency-version: 2.9.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-06T10:01:26+02:00",
          "tree_id": "071f9ebf3d04852c2883b7e1cbeff3995793f488",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/7219c45893cd8cc723776dcbb7d3c0870486a55b"
        },
        "date": 1791274922800,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.42592592592592,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.65439093484419,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.42293898969038,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 34.883720930232556,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 23.863636363636363,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.81541873485598,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 19.65811965811966,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.63739376770539,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.77263889881868,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 105.76923076923077,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.794612794612794,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.48028428274919,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 8.045977011494253,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.921501706484642,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.423426249108386,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 3.4482758620689653,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.18918918918919,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.33578883542845,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 23.809523809523807,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.26086956521739,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.82639885222382,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.25813815552851,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.8,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 37.913043478260875,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.664756446991404,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.03634146630076,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.34380453752182,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.97841726618705,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.90184480358197,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 101.6,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.158512720156555,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.488151658767773,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.416691792894255,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 29.09090909090909,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.481409001956946,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.558869701726843,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.4538537631683,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.732142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 187.45098039215685,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 154.43037974683546,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.82729706986657,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 156.25,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0fa5d8372c58a4c3a2fc4079f493987791e29ca9",
          "message": "Bump rules_go from 0.63.0 to 0.64.1 (#253)\n\nBumps [rules_go](https://github.com/bazel-contrib/rules_go) from 0.63.0 to 0.64.1.\n- [Release notes](https://github.com/bazel-contrib/rules_go/releases)\n- [Commits](https://github.com/bazel-contrib/rules_go/compare/v0.63.0...v0.64.1)\n\n---\nupdated-dependencies:\n- dependency-name: rules_go\n  dependency-version: 0.64.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-06T10:01:52+02:00",
          "tree_id": "c9202d0802fdf7ca2ade8f9bbbf491a08af7e21c",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/0fa5d8372c58a4c3a2fc4079f493987791e29ca9"
        },
        "date": 1791276040233,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.41860465116278,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 70.17045454545455,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.45437241066345,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 89,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 34.883720930232556,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 23.863636363636363,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.81541873485598,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 19.65811965811966,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 116.27906976744187,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.85227272727273,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.95524894343714,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 102.803738317757,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.794612794612794,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.48028428274919,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 8.045977011494253,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.490682142470149,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 10.638297872340425,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.306122448979592,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 29.062661096690668,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 22.22222222222222,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.71929824561404,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.36219336219335,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.32118428861708,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.8,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 37.913043478260875,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.664756446991404,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.03634146630076,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.95652173913044,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 93.96551724137932,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.46551384986402,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 84.04669260700389,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.411764705882355,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.1585557299843,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.36186674236097,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.785714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.481409001956946,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.558869701726843,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.4538537631683,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.732142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 184.765625,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 153.47003154574134,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.32254298472623,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 164.31718061674007,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "justin.kaeser@jetbrains.com",
            "name": "Justin Kaeser",
            "username": "jastice"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a1f4bd7a768d758de2cb59746a293193dd7e74b9",
          "message": "Omit the default compile dependency type (#251)\n\nCOMPILE_TIME is the zero-valued enum default in the proto3 schema. Thus,\nin this case that field can be omitted without loosing any data.",
          "timestamp": "2026-10-06T10:42:51+02:00",
          "tree_id": "4e32cf5956a8f327ba75102e1c84f2dd2011aefa",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/a1f4bd7a768d758de2cb59746a293193dd7e74b9"
        },
        "date": 1791277398301,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.95348837209302,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.65439093484419,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.21441495177137,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 90.9090909090909,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.8300283286119,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.516813258707316,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 20.175438596491226,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.13953488372093,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 73.87640449438202,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.66465879075973,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 94.54545454545455,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.35294117647059,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.794612794612794,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.16540550793515,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 10.638297872340425,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.193837678861232,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 19.047619047619047,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.810650887573964,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.202702702702704,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.501177750582606,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 26.436781609195403,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 108.43585237258348,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.79509379509379,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.79242079811394,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 101.21457489878543,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.05429071803853,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.477633477633475,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.02450312213976,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 38.114754098360656,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.14982578397212,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.12068965517241,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.46213902276855,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 86.8,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.962818003913892,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.67295597484277,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.356332715647987,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 28.125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.50980392156863,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.924050632911392,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.741854086594733,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.434782608695652,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.32289628180038,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.43328100470958,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.28457111326037,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 174.54545454545453,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fdda5f228eb97bf68dda284dfd8d6b8f3da067ea",
          "message": "Update testing range for rules_go (#254)",
          "timestamp": "2026-10-06T12:08:05+02:00",
          "tree_id": "be4b9cce137ea838e7ae7f5e3d267808e79e3301",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/fdda5f228eb97bf68dda284dfd8d6b8f3da067ea"
        },
        "date": 1791282193204,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.48837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.03389830508475,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.56930539545931,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 86.91588785046729,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.491525423728813,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.50517634146048,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 41.23711340206185,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 72.93447293447294,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.98883742977893,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 101.03092783505154,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.54237288135593,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.832941303895165,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.491525423728813,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 13.977586991648,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.976190476190478,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 16.271186440677965,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 29.68508762541501,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 18.88888888888889,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.7391304347826,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.69054441260745,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.08732506347609,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 103.68852459016394,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.19444444444444,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.857142857142854,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.193509075570745,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.99476439790577,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.12068965517241,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.5450576097664,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 102.8,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.767123287671232,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 26.959247648902824,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.153354263065683,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25.11013215859031,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.285714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.428120063191153,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.414322608270588,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.894273127753303,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 187.2549019607843,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 153.2385466034755,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.0748033915087,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 174.54545454545453,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9887b040c01ab1522442895494b5fec87c9653c7",
          "message": "Add support for foreign_cc (#255)\n\n* Add support for rules_foreign_cc\n\nAnother way to define CC libraries is rules_foreign_cc. All the\ninformation needed to build against them is already contained in\nCcInfo, so new information is needed. However, we need to ensure\nthat if the build output group is requested, the headers (which are\ngenerated by design) actually get built. By the way rules_foreign_cc\nis organised internally, this does not happen by the cc_info aspect\nrequesting all non-source headers. So we have trigger the (only,\ngigantic) action of a rules_foreign_cc target by requesting output\nthrough a specialized module. In order to unambigiously signal that\na target was recognized as foreign, we report the rule kind in the\nForeignCcInfo message.\n\n* Add test for foreign make\n\n... using, essentially, the example given in rules_foreign_cc, however\nwith missing dependencies and destdir support added to the Makefile.\n\n* Temporarily bump python requirement for BCR deployment\n\n... to avoid problems with rules_python 1.9.0 on Windows CI.",
          "timestamp": "2026-10-07T20:39:47+02:00",
          "tree_id": "224718853f725fee2ead6ced7c4ae93806c8477b",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/9887b040c01ab1522442895494b5fec87c9653c7"
        },
        "date": 1791399577331,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 115.42056074766356,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.08781869688386,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.34495997953564,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 113.99999999999999,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.113314447592067,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.3572107102925,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 44.329896907216494,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.85227272727273,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.27989862866237,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 99.03846153846155,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.60544217687075,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.279344798258194,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 6.382978723404255,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.117647058823529,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.41200674173826,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.254237288135593,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.964954917269004,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.72916666666667,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.84549356223177,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.20694699025084,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 97.6,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.54305799648506,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.477633477633475,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.5300198961009,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 34.8,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.69284467713787,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.69064748201438,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.24422784851065,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 86.4,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.411764705882355,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.629513343799054,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.560028681149504,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 28.125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.481409001956946,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.744075829383887,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.628236774481381,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.8884540117417,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.43328100470958,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.9807852814635,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 162.9955947136564,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d4f4c49c4b88c059b92dce5761db9a2911b67e9",
          "message": "Increase testing range for rules_pyton (#256)\n\n... and also add a relevant inbetween version.",
          "timestamp": "2026-10-08T09:06:21+02:00",
          "tree_id": "d7c9b4647af12e9dda8998fd90c55912cb7bd179",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/0d4f4c49c4b88c059b92dce5761db9a2911b67e9"
        },
        "date": 1791444478850,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.95327102803739,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.93767705382436,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.63820065399321,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 76.92307692307693,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 36.44859813084112,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.113314447592067,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.44867080910628,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 27.27272727272727,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 119.1588785046729,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.92307692307693,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 118.17259482408542,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 81.57894736842105,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.220338983050848,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.57821449125169,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.66944449492705,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.810650887573964,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.932203389830507,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.697828495720394,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 30.952380952380953,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.18038528896672,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.5179856115108,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.59919762820012,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 97.6,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.26086956521739,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.99856527977044,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.25812050574069,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.34380453752182,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.12068965517241,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.67461791129244,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 91.43968871595331,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.767123287671232,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.129337539432175,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.029990850736443,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.431718061674008,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.0625,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.58609794628752,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.432234124375153,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 187.47553816046968,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.74725274725273,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.4683938531219,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 139.1304347826087,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "37ca1d1288957a42d3bba5a5b5148a9531c1ae3a",
          "message": "Switch to explicit python __init__.py files (#257)\n\nThis is acutally a no-op, as we do not depend on implicit __init__.py\nfiles; let's just declare it to not regress (and get rid of the legacy\nwarning).",
          "timestamp": "2026-10-08T15:26:52+02:00",
          "tree_id": "9bd302f9abf84565db01f6d4babc4eee8d938895",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/37ca1d1288957a42d3bba5a5b5148a9531c1ae3a"
        },
        "date": 1791467237441,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.95327102803739,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.57954545454545,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.07847172908806,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 90.9090909090909,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 36.44859813084112,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.113314447592067,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.44867080910628,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 27.27272727272727,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.13953488372093,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.06197555268163,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 110.00000000000001,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 23.89431663162657,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.66944449492705,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.218934911242602,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.202702702702704,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.62867843892913,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 18.88888888888889,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.46853146853145,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.95402298850574,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.861772768918,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 94.73684210526315,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.26086956521739,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.99856527977044,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.25812050574069,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 107.56013745704468,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 93.61702127659575,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 108.3378875884589,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 78.98832684824903,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.215686274509807,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.164556962025316,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.420755386260552,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 28.125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.0625,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.58609794628752,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.432234124375153,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 187.2549019607843,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 153.30188679245282,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 188.03544154328105,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 167.40088105726872,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d223910e40cc7b2973ba4e0708fa201c3ca95552",
          "message": "Start testing for bazel 10 (#258)",
          "timestamp": "2026-10-08T17:06:08+02:00",
          "tree_id": "9ea99305ac9a8a051573e49144b66dfbe712076c",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/d223910e40cc7b2973ba4e0708fa201c3ca95552"
        },
        "date": 1791473061074,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.95327102803739,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 74.14772727272727,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.55092014192252,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 87.71929824561403,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 36.44859813084112,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.113314447592067,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.44867080910628,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 27.27272727272727,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.56818181818183,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.56513241106292,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 102.803738317757,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.457912457912458,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.19252918630366,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 18.88888888888889,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.66944449492705,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.527027027027026,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.493931245427977,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.63176265270506,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.82209469153516,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.90402112529125,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 97.54098360655738,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.26086956521739,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.99856527977044,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.25812050574069,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 108.43373493975903,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 93.61702127659575,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 108.57091204496847,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 97.24409448818898,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.01960784313726,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 26.88679245283019,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.336365030457706,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 28.125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.0625,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.58609794628752,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.432234124375153,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 187.05882352941177,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 151.33437990580848,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.7816279162154,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 164.31718061674007,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pasynkov@gmail.com",
            "name": "Evgenii Pasynkov",
            "username": "noxvost"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b1cc13c8d9b153df89d702e1cfb21be1c4301dc6",
          "message": "Request the Kotlin generated jars in the build output group (#259)\n\nThe Kotlin module reports the annotation processing and KSP jars in\ngenerated_jars. But it did not add them to the intellij-build output\ngroup. For Bazel, these jars are only inputs of the Kotlin compile\naction.\n\nWith a remote or a disk cache, Bazel downloads only the requested\noutputs on a cache hit. So the KSP source jar and class jar were not\non disk, and the IDE showed red code for the generated declarations.\nAn example is an internal declaration that the KSP output and the\nhand-written sources share.\n\nAdd the generated class jars and source jars to the build output\ngroup, as the Java module does.\n\nThe KSP fixture did not compile, because the processor had no\nServiceLoader registration. The old tests did not see this, because\nthey requested only intellij-info. Add the registration and request\nthe sync and build output groups for the fixture.",
          "timestamp": "2026-10-12T18:22:24+02:00",
          "tree_id": "eb51988bd4c51bd2dcaac3cb5cc217245d9dd0e0",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/b1cc13c8d9b153df89d702e1cfb21be1c4301dc6"
        },
        "date": 1791823224595,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.42592592592592,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 74.22096317280453,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.52129558879042,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 90.9090909090909,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.8300283286119,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.14828251784316,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 44.329896907216494,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.75700934579439,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.92957746478874,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.72171769209578,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.52941176470588,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.47974548509556,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 6.382978723404255,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 12.352941176470589,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.45945945945946,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 13.660558063740485,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 26.47058823529412,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.18918918918919,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.268463890764544,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.08695652173914,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.70243204577969,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.6940323301421,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 95.66929133858267,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.7434554973822,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.04597701149425,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.56506824598462,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.24305555555556,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.98853868194843,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 110.69201924278946,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 101.6,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30.528375733855185,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.64612954186414,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.337337505506824,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 23.348017621145374,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.50980392156863,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.744075829383887,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.626720209665855,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.29411764705884,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 154.04120443740095,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.53125073975036,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 174.54545454545453,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "34884977+Krystian20857@users.noreply.github.com",
            "name": "NothingButYou",
            "username": "Krystian20857"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "de7a4a027ec74cd3743a3da9fbb5db3f4a152f2c",
          "message": "Fix handling of absent optional toolchains (#260)\n\nOptional toolchains (mandatory = False) resolve to `None` if no matching toolchain was found.",
          "timestamp": "2026-10-19T09:07:59+02:00",
          "tree_id": "4a7816caed6366005971d6da55493ce611ef9088",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/de7a4a027ec74cd3743a3da9fbb5db3f4a152f2c"
        },
        "date": 1792394812418,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.41860465116278,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.95774647887325,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.71769072031029,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 85.45454545454545,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.460596033617996,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 27.27272727272727,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.56818181818183,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.97538163482375,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.52941176470588,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.162162162162163,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.26024247034618,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 3.1914893617021276,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.349730088176605,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 10.638297872340425,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 28.402366863905325,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.254237288135593,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 29.116905976799984,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 18.88888888888889,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.90861159929702,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.64161849710982,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.40940756792554,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 97.6,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.473684210526315,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.76623376623377,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.43288411648768,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 35.22267206477733,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.62717770034843,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.98278335724534,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.31456302718532,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 101.6,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.158512720156555,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 26.687598116169546,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.165943863743973,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 28.125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.481409001956946,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.89308176100629,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.55393446282151,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.215859030837004,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.12720156555773,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.74725274725273,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.32788325302712,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 166.51785714285714,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8cb0fc3702d73d5e534caa6e620a9e15661d5fb3",
          "message": "Bump rules_python from 2.3.4 to 2.4.2 (#263)\n\nBumps [rules_python](https://github.com/bazel-contrib/rules_python) from 2.3.4 to 2.4.2.\n- [Release notes](https://github.com/bazel-contrib/rules_python/releases)\n- [Changelog](https://github.com/bazel-contrib/rules_python/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/bazel-contrib/rules_python/compare/2.3.4...2.4.2)\n\n---\nupdated-dependencies:\n- dependency-name: rules_python\n  dependency-version: 2.4.2\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-19T11:41:46+02:00",
          "tree_id": "acc1dd0719c6ee1764838ee14bdee3a4bf69b030",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/8cb0fc3702d73d5e534caa6e620a9e15661d5fb3"
        },
        "date": 1792404150579,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.95327102803739,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.95774647887325,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.73944221207945,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 113.99999999999999,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 36.44859813084112,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.8300283286119,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.378374428096045,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 24.545454545454547,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.3541076487252,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.85765805925921,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.52941176470588,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.837837837837837,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.33390778988471,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 3.1914893617021276,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.764309764309765,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.120904271952197,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.54054054054054,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.576382603042006,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 15.476190476190476,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.43478260869566,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.6829268292683,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.93395504083958,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 96.8503937007874,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.09249563699825,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.99856527977044,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.85100741439369,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 32.677165354330704,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.43478260869566,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.27896995708154,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 110.68619366856767,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 105.26315789473684,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.01960784313726,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.12006319115324,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.349816247976865,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 31.818181818181817,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.481409001956946,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.050078247261347,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.588674873579269,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.13215859030837,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 187.3046875,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 153.87045813586099,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.13622286679853,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 166.51785714285714,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b36f1511264209ca0c95b5ad4ac72822ac1ef13c",
          "message": "Use stable sandbox directory (#265)\n\n* use stable sandbox directory\n\n* retry for windows\n\n* bump llvm_toolchain version",
          "timestamp": "2026-10-19T12:19:00+02:00",
          "tree_id": "395dfd2559bf9283f8e295515c3e73e93ed5698c",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/b36f1511264209ca0c95b5ad4ac72822ac1ef13c"
        },
        "date": 1792406177454,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.88372093023256,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.50427350427351,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.080929600595,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 81.30841121495327,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 18.87323943661972,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.44020540412149,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 28.846153846153843,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 119.1588785046729,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.13636363636364,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.8127972540209,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 108.65384615384615,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.54237288135593,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.554241944562396,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.609467455621301,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.491525423728813,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 13.480671780033374,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.915254237288137,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 29.162953241456123,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.91304347826087,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.83381088825216,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.52986523538557,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 84.39999999999999,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.81118881118881,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.57348703170029,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.97801226224938,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 33.6,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.82952548330405,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.54335260115607,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 113.00200659319218,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 98.4251968503937,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.158512720156555,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.164556962025316,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.260837938419222,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.705882352941178,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.60759493670886,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.945285817163532,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 8.695652173913043,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.71428571428572,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.20125786163524,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.5608965630388,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 170.98214285714286,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "177864cd86af73ed855596ab09d4cd5dc49970d1",
          "message": "Python: increase testing range (#266)",
          "timestamp": "2026-10-20T09:08:49+02:00",
          "tree_id": "bb8a68d7208cdb79db37853e6f9435d17ab3360a",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/177864cd86af73ed855596ab09d4cd5dc49970d1"
        },
        "date": 1792481190008,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.95348837209302,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.29545454545455,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.28218349463664,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 18.87323943661972,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.44020540412149,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 28.846153846153843,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.3541076487252,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.32056644786732,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.54237288135593,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.82632637840494,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.609467455621301,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.491525423728813,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 13.480671780033374,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.254237288135593,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.828586005000904,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 13.829787234042554,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.7391304347826,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.1090387374462,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.22003327658793,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.81118881118881,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.57348703170029,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.97801226224938,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 33.6,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.53846153846155,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.40287769784173,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.95967646138183,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 99.19028340080972,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.3203125,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.12006319115324,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.05675241328053,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 28.125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.705882352941178,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.60759493670886,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.945285817163532,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 8.695652173913043,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 184.93150684931507,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.35849056603774,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.342823507175,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 161.67400881057267,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ea76a895de851b30237cfcef229a1a5020d3c767",
          "message": "Support shared and persistent repository-contents cache (#267)\n\nSupport setting a persistent repo_contents_cache directory\n\nA lot of our tests fixtures involve heavy IO, mainly from unpacking\nexternal repositories. We already use --repo_contents_cache where\navailable, however, on a per-worker basis. Allowing the user to set\na common, persistent, location avoids the overhead of unpacking a\nrepository once per worker, which is relevant both, if more than one\nworker is used, as well as when starting freash after (idle) shutdown.",
          "timestamp": "2026-10-20T09:09:01+02:00",
          "tree_id": "c8e98a6dc1fd5f0f79048b825ce896a8db17b425",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/ea76a895de851b30237cfcef229a1a5020d3c767"
        },
        "date": 1792482245265,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.88372093023256,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.08781869688386,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.39047592972848,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 93.45794392523365,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 18.87323943661972,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.44020540412149,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 28.846153846153843,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 116.74418604651163,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 72.44318181818183,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.71556226098663,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 67.54385964912281,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.969283276450511,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.466157819869554,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.609467455621301,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.491525423728813,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 13.480671780033374,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.527027027027026,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.644379679753882,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.55555555555556,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.28571428571428,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 105.65880383585993,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 101.21457489878543,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.81118881118881,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.57348703170029,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.97801226224938,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 33.6,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.80701754385964,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.6911976911977,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 113.55012610305968,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 104.91803278688525,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.7109375,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.804107424960506,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 29.79435184625657,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 23.348017621145374,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.705882352941178,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.60759493670886,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.945285817163532,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 8.695652173913043,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 187.05882352941177,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.0440251572327,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.63060754583717,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 167.85714285714286,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "274481315+jetbrains-air[bot]@users.noreply.github.com",
            "name": "jetbrains-air[bot]",
            "username": "jetbrains-air[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2a800b22c38f3270359c994c60b92fc71667e372",
          "message": "Bump maven dependencies (#264)\n\ncom.fasterxml.jackson.core:jackson-databind: 2.22.3 -> 2.22.4",
          "timestamp": "2026-10-20T09:49:51+02:00",
          "tree_id": "d2299652099c94a0d08d1bf63d7baae57806f34b",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/2a800b22c38f3270359c994c60b92fc71667e372"
        },
        "date": 1792483764621,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.48837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 74.14772727272727,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.97677725277808,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 99.03846153846155,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.2090395480226,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.17096386867453,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 37,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.56818181818183,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.9689632673002,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 108.65384615384615,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.485207100591715,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 11.864406779661017,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 23.601478610427225,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.117647058823529,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.830508474576272,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.58228634395439,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 23.809523809523807,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 28.402366863905325,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.646258503401361,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 29.36728259290459,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.02599653379549,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.28571428571428,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 105.44687052493542,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 37.954939341421145,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.05128205128205,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 37.7772263094822,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 35.43307086614173,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.7338003502627,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.25829725829726,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.53894474832845,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 101.6,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.767123287671232,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.164556962025316,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.090739246602418,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25.11013215859031,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.50980392156863,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.60759493670886,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.61223520056117,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.15625,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 154.43037974683546,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.0516533816115,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 167.85714285714286,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5331c52d60365886ef3387f7a114a50f5194858b",
          "message": "Bump rules_kotlin from 2.4.20 to 2.4.21 (#269)\n\n* Bump rules_kotlin from 2.4.20 to 2.4.21\n\nBumps [rules_kotlin](https://github.com/bazel-contrib/rules_kotlin) from 2.4.20 to 2.4.21.\n- [Release notes](https://github.com/bazel-contrib/rules_kotlin/releases)\n- [Changelog](https://github.com/bazel-contrib/rules_kotlin/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/bazel-contrib/rules_kotlin/compare/v2.4.20...v2.4.21)\n\n---\nupdated-dependencies:\n- dependency-name: rules_kotlin\n  dependency-version: 2.4.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump rules_kotlin from 2.4.20 to 2.4.21 for testing\n\n* bump BCR dependency\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-10-20T20:56:07+02:00",
          "tree_id": "d6b7cb3f2859a0c69784dda6e743e51a762aa614",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/5331c52d60365886ef3387f7a114a50f5194858b"
        },
        "date": 1792523917274,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.41860465116278,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.44632768361582,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.16306768099483,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 88.18181818181819,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.8300283286119,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.066379751593715,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 28.037383177570092,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.63739376770539,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.19885163649467,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.43658649843291,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 17.5,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.45945945945946,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.2046541789181,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 29.166666666666668,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.932203389830507,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 29.367324859968306,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 30.952380952380953,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.18038528896672,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 90.07194244604317,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.47505720967222,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 85.6,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.56893542757417,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.7116212338594,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.52602257602988,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.65182186234818,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.10526315789473,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.39884393063583,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.68302307136244,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 108.33333333333333,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.767123287671232,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.278041074249604,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.413941454562437,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25.11013215859031,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.285714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.71585557299843,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.332012728777402,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.894273127753303,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 184.7358121330724,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.9225908372828,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.49431175457062,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 162.9955947136564,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e31d183f208db5cf22aac94ed958114764814d8f",
          "message": "Bump rules_cc from 0.2.25 to 0.2.26 (#261)\n\n* Bump rules_cc from 0.2.25 to 0.2.26\n\nBumps [rules_cc](https://github.com/bazelbuild/rules_cc) from 0.2.25 to 0.2.26.\n- [Release notes](https://github.com/bazelbuild/rules_cc/releases)\n- [Commits](https://github.com/bazelbuild/rules_cc/compare/0.2.25...0.2.26)\n\n---\nupdated-dependencies:\n- dependency-name: rules_cc\n  dependency-version: 0.2.26\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump rules_cc from 0.2.25 to 0.2.26 for testing\n\n* bump BCR dependency\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-10-21T17:53:08+02:00",
          "tree_id": "01afd70487d95141f69f144776a2b1d208e17bc6",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/e31d183f208db5cf22aac94ed958114764814d8f"
        },
        "date": 1792599282662,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.95327102803739,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.80453257790369,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.6865120779721,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.047619047619047,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.10372515852903,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 37,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.78753541076487,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.38798950736602,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 102.803738317757,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.794612794612794,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.288777503814526,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.2021664637766,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.202702702702704,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.30353569810407,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.56521739130436,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.1090387374462,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.1812407384519,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 94.48818897637796,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.81118881118881,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.76623376623377,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.99408910802669,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.25919439579685,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.40259740259741,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.62396058050564,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 102.42914979757086,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.215686274509807,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.51572327044025,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.485448018625938,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 23.47826086956522,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.285714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.244897959183673,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.616142978370943,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 184.93150684931507,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.03761755485894,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.700181010624,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 166.07929515418502,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1ee5028efdc090f1265006641836aeee376815e",
          "message": "Resolve Xcode from action envrionment (#268)\n\nXcode information is now reported on the cc toolchain instead of through the separate `xcode_info` module, which is removed and its `XcodeIdeInfo` message was deprecated. The toolchain writes a \\0 byte separated env file with DEVELOPER_DIR and SDKROOT resolved from the action environment, similar to how rules_apple support resolves Xcode. It can be accessed from `CToolchainIdeInfo.xcode_info` and can be read with the new `readEnvFromFile` SDK function.",
          "timestamp": "2026-10-22T09:00:29+02:00",
          "tree_id": "eb98c43c45480d1dad8fe668cb49cc959a7dae53",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/c1ee5028efdc090f1265006641836aeee376815e"
        },
        "date": 1792653449487,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.48837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.67605633802818,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.24671079274755,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.454545454545457,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.142547977864304,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 28.037383177570092,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.2840909090909,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.93604751011813,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 101.92307692307692,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.35294117647059,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.533641729769336,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.345305657279859,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 3.0927835051546393,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.218934911242602,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 18.855218855218855,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.667662126588482,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.88091068301226,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.65994236311239,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.27214898857069,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 97.6,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.64912280701755,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.669064748201436,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.27863262129595,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 35.22267206477733,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.08695652173913,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.14285714285714,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 110.6283243208129,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 106.55737704918033,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.215686274509807,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.67295597484277,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.657502286150702,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.785714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.50980392156863,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.20754716981132,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.665078221475008,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.86274509803923,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.20125786163524,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.62455575060494,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 159.56521739130434,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3f5e8b0147d45967e4ad4f5a09ddd7f5eca15b41",
          "message": "Bump rules_go from 0.64.1 to 0.64.2 (#262)\n\n* Bump rules_go from 0.64.1 to 0.64.2\n\nBumps [rules_go](https://github.com/bazel-contrib/rules_go) from 0.64.1 to 0.64.2.\n- [Release notes](https://github.com/bazel-contrib/rules_go/releases)\n- [Commits](https://github.com/bazel-contrib/rules_go/compare/v0.64.1...v0.64.2)\n\n---\nupdated-dependencies:\n- dependency-name: rules_go\n  dependency-version: 0.64.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump rules_go from 0.64.1 to 0.64.2 for testing\n\n* bump BCR dependency\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-10-22T12:21:45+02:00",
          "tree_id": "db239906f87ba4878d0b71dfe29e735cf36f8ab9",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/3f5e8b0147d45967e4ad4f5a09ddd7f5eca15b41"
        },
        "date": 1792665831582,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 115.42056074766356,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.31638418079096,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.9780607122047,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 101.92307692307692,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.37581033185925,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 20.175438596491226,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.14124293785311,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.77746652886111,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 107,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.54370874972617,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.904761904761903,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.45945945945946,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.57498449417009,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.54054054054054,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.879348532818216,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 19.047619047619047,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.55555555555556,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.28571428571428,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.10599195099415,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 87.6923076923077,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.32752613240418,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.33190271816881,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.23406655361236,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.28070175438596,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.39884393063583,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.67139108215804,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 98.4,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.01960784313726,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.001569858712713,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.16790887034324,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25.11013215859031,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.285714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.744075829383887,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.52597672201292,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 15.454545454545453,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.49019607843138,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 153.2385466034755,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.19334564017643,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 165.17857142857142,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "879289e3ab244f1cf032eab98a54e926ef92ce02",
          "message": "Bump rules_scala from 7.3.0 to 7.4.0 (#271)\n\n* Bump rules_scala from 7.3.0 to 7.4.0\n\nBumps [rules_scala](https://github.com/bazel-contrib/rules_scala) from 7.3.0 to 7.4.0.\n- [Release notes](https://github.com/bazel-contrib/rules_scala/releases)\n- [Commits](https://github.com/bazel-contrib/rules_scala/compare/v7.3.0...v7.4.0)\n\n---\nupdated-dependencies:\n- dependency-name: rules_scala\n  dependency-version: 7.4.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump rules_scala from 7.3.0 to 7.4.0 for testing\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Daniel Brauner <daniel.brauner@jetbrains.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-10-22T14:09:53+02:00",
          "tree_id": "c2278d1654bd36d70d574746afbe280c664e152e",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/879289e3ab244f1cf032eab98a54e926ef92ce02"
        },
        "date": 1792672155044,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.48837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.72727272727273,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.45013099716101,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 90.9090909090909,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.37581033185925,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 20.175438596491226,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.5042492917847,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.81921026339113,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 107,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.35294117647059,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.457912457912458,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.297033489503335,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.45945945945946,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.57498449417009,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.593220338983052,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.486814999155346,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 22.988505747126435,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.16783216783216,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.25251076040172,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.53916079077102,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 93.60000000000001,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.32752613240418,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.33190271816881,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.23406655361236,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.75438596491227,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.54676258992806,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.45682598318373,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 96.10894941634241,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.767123287671232,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 26.729559748427672,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.221666580408836,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 24.782608695652176,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.285714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.744075829383887,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.52597672201292,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 15.454545454545453,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 187.2549019607843,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.0440251572327,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.4317434755655,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 162.9955947136564,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e76ba0c0ad3ea40d6afb788b44fe8aaa3d1365d0",
          "message": "Bump rules_jvm_external from 7.1 to 7.2 (#270)\n\nBumps [rules_jvm_external](https://github.com/bazel-contrib/rules_jvm_external) from 7.1 to 7.2.\n- [Release notes](https://github.com/bazel-contrib/rules_jvm_external/releases)\n- [Commits](https://github.com/bazel-contrib/rules_jvm_external/compare/7.1...7.2)\n\n---\nupdated-dependencies:\n- dependency-name: rules_jvm_external\n  dependency-version: '7.2'\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-22T14:59:50+02:00",
          "tree_id": "8717d01492f700877d3993ec7b27a108c2c356d5",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/e76ba0c0ad3ea40d6afb788b44fe8aaa3d1365d0"
        },
        "date": 1792675162344,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.95327102803739,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.86363636363636,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.0647736413345,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 107,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.37581033185925,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 20.175438596491226,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.64788732394366,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.68924238548637,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 110.00000000000001,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.5,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.97942463850269,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.45945945945946,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.57498449417009,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.915254237288137,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.861902011482734,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 108.26010544815465,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.65079365079364,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.7408206088517,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 97.6,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.32752613240418,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.33190271816881,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.23406655361236,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.51832460732984,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.13180515759312,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.12557132497795,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 87.85425101214574,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.962818003913892,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.315541601255887,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.189440204872,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 31.818181818181817,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.285714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.744075829383887,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.52597672201292,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 15.454545454545453,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.68627450980392,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.59026687598117,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.7927294163489,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 162.9955947136564,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "92928368+brm82@users.noreply.github.com",
            "name": "Edem Ibraimov",
            "username": "brm82"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4365b11641179dc68c1e0c6ab6ba519c4c3749b3",
          "message": "Report the headers a cc target declares (#273)\n\nCIdeInfo.CompilationContext gains direct_headers: the public, private and\ntextual headers of the target itself. The aspect already computed that list\nfor the output groups, so this only passes it through to the proto.",
          "timestamp": "2026-10-23T14:59:48+02:00",
          "tree_id": "d3891f667361be086a4a909276ea2bc3995fd2a6",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/4365b11641179dc68c1e0c6ab6ba519c4c3749b3"
        },
        "date": 1792761593400,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.48598130841121,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.29545454545455,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.13459118434066,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 93.45794392523365,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 34.72222222222222,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.454545454545457,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.19954929884865,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.61538461538461,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 72.64957264957265,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.40440483564119,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 76.92307692307693,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.076923076923077,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 16.554054054054053,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.394972942272428,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.764309764309765,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.140437438524604,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.54054054054054,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.426582452410283,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 23.809523809523807,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.28272251308901,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.69054441260745,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.73817891661403,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 96.8503937007874,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.16083916083916,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.189655172413794,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.06013221465845,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.6,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.41666666666667,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.85121602288984,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 110.9505755168611,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 97.27626459143968,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.411764705882355,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.51572327044025,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.562516142633957,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.431718061674008,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.285714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.029827315541601,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.491130227631638,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.73913043478261,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.88235294117646,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 151.72413793103448,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.6848677895599,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 169.64285714285714,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "274481315+jetbrains-air[bot]@users.noreply.github.com",
            "name": "jetbrains-air[bot]",
            "username": "jetbrains-air[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8fce103e37aaeed9986de7b9a56521f2f50b083c",
          "message": "Bump maven dependencies (#274)\n\n- com.google.code.gson:gson 2.14.0 -> 2.15.0\n- com.google.errorprone:error_prone_annotations 2.50.0 -> 2.51.0\n\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-10-26T09:51:01+01:00",
          "tree_id": "e30987f316e09cfa852c4c79f1bf262dd405a167",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/8fce103e37aaeed9986de7b9a56521f2f50b083c"
        },
        "date": 1793005817315,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.01869158878503,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 71.83098591549296,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.08928628941615,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 96.15384615384616,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.886363636363637,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 33.78728268012733,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 28.037383177570092,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.75700934579439,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.22096317280453,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.68788515540787,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 81.30841121495327,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.203389830508476,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 25.084075437684266,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.491525423728813,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.305316076569586,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.576271186440678,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.31178495347608,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.46853146853145,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.66187050359711,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.18582589193619,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.38056680161942,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.19444444444444,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.761087267525035,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.15850748006287,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.6,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.1692844677138,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.12068965517241,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.96036184746706,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 88,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.767123287671232,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.17219589257504,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.157502204845137,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.785714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.090019569471623,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 11.79245283018868,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.20863820260714,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.537444933920703,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.90998043052838,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 154.74683544303798,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.46820703581864,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 166.07929515418502,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "677507650f8b5b799437bf0a3d2ba89bd2147f34",
          "message": "Configurable attributes (#272)\n\n* Allow setting the attr_aspects when configuring the aspect\n\nWhile [\"*\"] is the sensibe default for most use cases, there are some\nrare situations where not walking all attributes is desirable. Therefore,\nallow overriding this default; we also explicitly allow the empty set\nof attributes.\n\n* Aspect configuration: support setting the aspect_attrs",
          "timestamp": "2026-10-26T14:03:52+01:00",
          "tree_id": "69b27827baf002d6329e00e6d7ce1b4cc3e9ecc9",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/677507650f8b5b799437bf0a3d2ba89bd2147f34"
        },
        "date": 1793021173050,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.48837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.65439093484419,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.80919777957432,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 99.03846153846155,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.05166553960988,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 37,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.75700934579439,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.5042492917847,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.56404822108368,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 94.54545454545455,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.52941176470588,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.660485432550175,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 6.382978723404255,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.16949152542373,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.463788522566059,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 19.047619047619047,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.54054054054054,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.500907526904225,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.43478260869566,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.13161659513591,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.0682812940224,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 95.66929133858267,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.26086956521739,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.664756446991404,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.35743828139739,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 35.22267206477733,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 113.1810193321617,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.55043227665706,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 113.62515033447332,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.158512720156555,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.79746835443038,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.777284881776712,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.785714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.285714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.954186413902052,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.59031010261447,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 12.272727272727273,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.8884540117417,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 150.94043887147336,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.332142413446,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 160.79295154185021,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00073bfa25921202294aaf2877d18d2e69acd0b8",
          "message": "Update Bazel 10 rc2 (#275)",
          "timestamp": "2026-10-26T18:09:06+01:00",
          "tree_id": "42664fe7b268de32cfc745540dc17bf89648a077",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/00073bfa25921202294aaf2877d18d2e69acd0b8"
        },
        "date": 1793035778107,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 115.88785046728971,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.44632768361582,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.32521611395433,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 90.9090909090909,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.8300283286119,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.25483750011793,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 17.543859649122805,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.07082152974505,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.62073574261198,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 88.18181818181819,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.5,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.348015018621616,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.830508474576272,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.651626530972209,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 6.382978723404255,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 25.882352941176475,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.625850340136054,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 27.675954731581214,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 108.08435852372584,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.22766570605188,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.41357444183262,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.8,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.473684210526315,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.959537572254334,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.493010943818675,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 32.677165354330704,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.14982578397212,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 93.54375896700144,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.49122356710848,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 102.8,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.215686274509807,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.164556962025316,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.443434873310153,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 29.464285714285715,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.285714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.539184952978054,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.516944409239043,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.894273127753303,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.71428571428572,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.90423861852435,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.7891460847573,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 164.31718061674007,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "92608e55d3e27844a3651bebea086e644b49ef6e",
          "message": "Bump rules_go from 0.64.2 to 0.65.0 (#281)\n\n* Bump rules_go from 0.64.2 to 0.65.0\n\nBumps [rules_go](https://github.com/bazel-contrib/rules_go) from 0.64.2 to 0.65.0.\n- [Release notes](https://github.com/bazel-contrib/rules_go/releases)\n- [Commits](https://github.com/bazel-contrib/rules_go/compare/v0.64.2...v0.65.0)\n\n---\nupdated-dependencies:\n- dependency-name: rules_go\n  dependency-version: 0.65.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump rules_go from 0.64.2 to 0.65.0 for testing\n\n* bump BCR dependency\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-10-27T12:01:06+01:00",
          "tree_id": "af7eda56d0b25ede14897b6bd9ea5724e8a3c3ea",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/92608e55d3e27844a3651bebea086e644b49ef6e"
        },
        "date": 1793100226325,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.48837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.57954545454545,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.53407275758842,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 92.3076923076923,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.81395348837209,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.123775861008895,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 20.175438596491226,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.56818181818183,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.93410537523694,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 97.27272727272728,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.5,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.511208764191238,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 8.045977011494253,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.117647058823529,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.570499777625992,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 19.047619047619047,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.18918918918919,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.243872564258798,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 4.444444444444445,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.3555166374781,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.94964028776978,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.92265048084239,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 90.8,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.67595818815331,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.189655172413794,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.539881882016516,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 31.496062992125985,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.78260869565217,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.84527220630372,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.42698288973105,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 98,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.962818003913892,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.401574803149607,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.36582403511684,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 29.464285714285715,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.50980392156863,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.58609794628752,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.561521618971662,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 184.34442270058707,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 151.1773940345369,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.46460864889306,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 158.92857142857142,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "29910ddfd6fefb7628515e364329d7a3034c110e",
          "message": "Bump rules_python from 2.4.2 to 2.4.5 (#282)\n\n* Bump rules_python from 2.4.2 to 2.4.5\n\nBumps [rules_python](https://github.com/bazel-contrib/rules_python) from 2.4.2 to 2.4.5.\n- [Release notes](https://github.com/bazel-contrib/rules_python/releases)\n- [Changelog](https://github.com/bazel-contrib/rules_python/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/bazel-contrib/rules_python/compare/2.4.2...2.4.5)\n\n---\nupdated-dependencies:\n- dependency-name: rules_python\n  dependency-version: 2.4.5\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump rules_python from 2.4.2 to 2.4.5 for testing\n\n* bump BCR dependency\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-10-27T12:12:13+01:00",
          "tree_id": "623a8a43311eee845048c3aae939897b900366ca",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/29910ddfd6fefb7628515e364329d7a3034c110e"
        },
        "date": 1793101378920,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.48598130841121,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.52124645892351,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.87757094909236,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 75.43859649122807,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.81395348837209,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.123775861008895,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 20.175438596491226,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.13953488372093,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.78753541076487,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.82755833378633,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 99.03846153846155,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.809523809523807,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 17.28813559322034,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 25.686180846802316,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.117647058823529,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.570499777625992,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 19.047619047619047,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.915254237288137,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.726477081103376,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 22.988505747126435,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.2937062937063,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.23021582733813,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.85118849870194,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.38056680161942,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.67595818815331,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.189655172413794,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.539881882016516,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 31.496062992125985,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.41258741258741,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.69540229885058,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.54992755444468,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 101.6,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.962818003913892,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.401574803149607,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.36582403511684,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 29.464285714285715,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.50980392156863,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.112164296998422,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.750233016257436,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.13215859030837,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 183.72549019607843,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 151.1006289308176,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 184.04330116924282,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 167.27272727272725,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "21d4c0ff0ac0ffd99e14f0697854a41a0fff6206",
          "message": "Add api dump test (#276)\n\nNo breaking API changes should be possible without also updating the testing/tests/sdk/api.txt file.",
          "timestamp": "2026-10-27T15:44:53+01:00",
          "tree_id": "ca1aba0783ff95c9675f860837334ec9d15d9a61",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/21d4c0ff0ac0ffd99e14f0697854a41a0fff6206"
        },
        "date": 1793113346091,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.95348837209302,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.72727272727273,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.23000714061997,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.81395348837209,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.123775861008895,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 20.175438596491226,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.63739376770539,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.06798943809203,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 85.45454545454545,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.38120726990986,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.117647058823529,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.570499777625992,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 19.047619047619047,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.646258503401361,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.854813726680245,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.38194444444444,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.27324749642347,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 105.76523841246387,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 89.49416342412452,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.67595818815331,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.189655172413794,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.539881882016516,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 31.496062992125985,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.80139372822299,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.55172413793103,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.54865441037232,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 102.8,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.962818003913892,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.401574803149607,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.36582403511684,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 29.464285714285715,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.313725490196077,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.796208530805686,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.517582288960021,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 12.272727272727273,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.27450980392157,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 153.79746835443038,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.39030076000623,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 141.30434782608697,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b3e5bb8670c0316a636828824e3cc822355360aa",
          "message": "Bump rules_cc from 0.2.26 to 0.2.27 (#283)\n\n* Bump rules_cc from 0.2.26 to 0.2.27\n\nBumps [rules_cc](https://github.com/bazelbuild/rules_cc) from 0.2.26 to 0.2.27.\n- [Release notes](https://github.com/bazelbuild/rules_cc/releases)\n- [Commits](https://github.com/bazelbuild/rules_cc/compare/0.2.26...0.2.27)\n\n---\nupdated-dependencies:\n- dependency-name: rules_cc\n  dependency-version: 0.2.27\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump rules_cc from 0.2.26 to 0.2.27 for testing\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-10-28T07:42:47+01:00",
          "tree_id": "78f7fd28400d5890ef5bca66d17eb31aa99a2a43",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/b3e5bb8670c0316a636828824e3cc822355360aa"
        },
        "date": 1793170829397,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.95348837209302,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.37110481586402,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.4576107936367,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 88.18181818181819,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.81395348837209,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.123775861008895,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 20.175438596491226,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 116.27906976744187,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.06837606837607,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.6623607884239,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.5,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.477745593160314,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.117647058823529,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.570499777625992,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 19.047619047619047,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.810650887573964,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.864864864864865,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.778957929437325,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 10.638297872340425,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.44599303135888,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.82209469153516,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.3066945866347,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 97.6,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.67595818815331,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.189655172413794,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.539881882016516,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 31.496062992125985,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.18881118881119,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.69583931133428,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.39668810956167,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 104.0485829959514,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.962818003913892,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.401574803149607,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.36582403511684,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 29.464285714285715,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.677103718199607,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.10691823899371,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.54764233283637,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 6.086956521739131,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 188.8454011741683,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 155.37974683544306,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 187.2636122392073,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 167.85714285714286,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "9bab72edea87a57ea1cb6032327bcd9f2b0699e5",
          "message": "Reduce public API surface (#277)\n\nMakes as much of our API as internal as possible. This is a breaking change, but non of the APIs should be used by ultimate nor CLwB.",
          "timestamp": "2026-10-28T14:07:41+01:00",
          "tree_id": "8e479fe4b1cdc95eca58ee2caadd18bd1b30f78c",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/9bab72edea87a57ea1cb6032327bcd9f2b0699e5"
        },
        "date": 1793194115730,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.41860465116278,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.88135593220339,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.44910586781502,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 101.92307692307692,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.09606960224953,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 38.46153846153847,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.29378531073446,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.35656052805143,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 88.18181818181819,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.505073769747863,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.565155559929863,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 15.476190476190476,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 25.730994152046783,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.18918918918919,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 27.928420058080093,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 30,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.44599303135888,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.25251076040172,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.68842949516164,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 101.21457489878543,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.05429071803853,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.62193362193362,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.07293267564512,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.1692844677138,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.84527220630372,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.55080763445912,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 99.60629921259843,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.767123287671232,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 26.687598116169546,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.25202075521379,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 21.73913043478261,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.285714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.974683544303797,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.37841770997162,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.71428571428572,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.74725274725273,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.49834753170984,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 144.9339207048458,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b6c5a1628625de324a7e08c0749539589c00a2e",
          "message": "Add generic aspect deployment (#279)\n\n* add generic aspect deployment\n\n* fixed formatting\n\n* updated lock file\n\n* updated lock file\n\n* addressed review comment",
          "timestamp": "2026-10-28T18:30:14+01:00",
          "tree_id": "64a0935ca18700182deccf9198bba033be8e5b12",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/7b6c5a1628625de324a7e08c0749539589c00a2e"
        },
        "date": 1793209838428,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.95327102803739,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.80453257790369,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.57135659094139,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 90.65420560747664,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 34.72222222222222,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.8300283286119,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 33.964862960640616,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 27.27272727272727,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 119.1588785046729,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.85227272727273,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 118.01030355011184,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 24.404761904761905,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.559322033898304,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 25.07133343670963,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.090909090909092,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.00349208608603,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 19.047619047619047,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.810650887573964,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.527027027027026,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.818680928000923,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.993006993007,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.38505747126436,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.49644520316042,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 83.46456692913385,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.81118881118881,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.85509325681492,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.91254882633956,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.60945709281962,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.0937950937951,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 113.30153705081747,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 104.0485829959514,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.515625,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.11598746081505,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.189259749132958,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.431718061674008,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.50980392156863,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.578616352201259,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.882324462368535,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.732142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.49019607843138,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 153.32278481012656,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.85531029429262,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 160.8695652173913,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3311747f3f274cc12b530de4e530218b4c0243e3",
          "message": "Add CC debug aspect (#280)\n\n* added cc debug aspect\n\n# Conflicts:\n#\tsdk/lib/config.kt\n\n* added macOS test\n\n* added Linux test\n\n* fixed formatting\n\n* fixed formatting\n\n* added Windows tests",
          "timestamp": "2026-10-28T22:36:21+01:00",
          "tree_id": "6774106127b9f5c95cede831e0106aa0b2b305e8",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/3311747f3f274cc12b530de4e530218b4c0243e3"
        },
        "date": 1793224644287,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.0232558139535,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.37110481586402,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.42021052186678,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 107,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.2090395480226,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 33.949942259550106,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 21.49532710280374,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.85227272727273,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.07080222340511,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.52941176470588,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.513513513513514,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.898548094990666,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.19007335886141,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 15.476190476190476,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.810650887573964,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.932203389830507,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.764455032996207,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 23.809523809523807,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.09756097560977,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.67241379310344,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.94414717566912,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 92.91338582677166,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.26086956521739,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.42857142857143,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.16234784776144,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 32.677165354330704,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.08406304728547,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.25829725829726,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.63208338734489,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.962818003913892,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.472527472527474,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.435116214626696,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 28.125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.481409001956946,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.050314465408805,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.62550508525503,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.434782608695652,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.29411764705884,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 153.55450236966826,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.19287175778155,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 162.72727272727272,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b3bc5dcfebdcbe99e2d5f99e108a932c5de65ede",
          "message": "Support unconditionally dropping no-ide targets (#284)\n\n* Support dropping information obtained through no-ide targets\n\nIn this way, no output will be requested for targets reachable\nonly through no-ide targets, potentially avoiding costly actions\non \"generate sources and resync\". Note that this does not prevent\nthe aspect from walking those dependencies. Also for the no-ide\ntargets at the border, we leave a tomb stone, containging only the\nkey and the tags.\n\n* deployment: support drop_no_ide\n\nThis is an API change, but given that it only adds a new field to a data\nclass that has a default value, this should not break existing code.\n\n* Test infastructure: support testing drop_no_ide\n\n* Add test for dropping no-ide targets upon request",
          "timestamp": "2026-10-29T14:35:29+01:00",
          "tree_id": "df3fea13482b10c8b07e40d20ecdabf21d340769",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/b3bc5dcfebdcbe99e2d5f99e108a932c5de65ede"
        },
        "date": 1793282233956,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 115.42056074766356,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 74.14772727272727,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.14280550675231,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 102.803738317757,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.101123595505616,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.075091540305344,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 31.73076923076923,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.13636363636364,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.69059930681784,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 90.9090909090909,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.513513513513514,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.666878113415258,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 18.88888888888889,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.327760132730418,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.527027027027026,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.5015513056813,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 23.809523809523807,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.28272251308901,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.67862266857962,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.640450784642,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 84.39999999999999,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.71880492091388,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.910533910533914,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.77048941088804,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 33.6,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.90893169877407,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.54689754689755,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 113.06731175233405,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 101.6,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.7109375,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.001569858712713,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.37771196992053,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.481409001956946,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.029827315541601,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.590920059035305,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.537444933920703,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.71875,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.35109717868337,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.64197694919372,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 164.31718061674007,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "damian.baczynski@gmail.com",
            "name": "Damian Baczyński",
            "username": "lupuuss"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "361e77f2c32384d7267bfaf353f043be8c70c5b6",
          "message": "Add test_class attribute to JVM-info (#285)",
          "timestamp": "2026-10-29T14:36:07+01:00",
          "tree_id": "e525a7bfca5b920ae551a7c90951f04c645ff5cb",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/361e77f2c32384d7267bfaf353f043be8c70c5b6"
        },
        "date": 1793283326428,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.48598130841121,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.57954545454545,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.57860017508695,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 85.45454545454545,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.51282051282051,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.23451510346362,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 38.46153846153847,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.64788732394366,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.33598932502306,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 111.53846153846155,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 11.784511784511785,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.259672697502207,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 10.638297872340425,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.609467455621301,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.204081632653061,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.511181974038049,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.54054054054054,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.594937415641724,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.7391304347826,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.15549215406563,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.01515877023174,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 94.48818897637796,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.32752613240418,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.14203730272597,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.38745272066418,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 33.603238866396765,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.14982578397212,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.4131994261119,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.86156052533185,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 94.55252918287937,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.57142857142857,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.444794952681388,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.295238447448693,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 23.348017621145374,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.705882352941178,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.558869701726843,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.837907005470182,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.732142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.49706457925637,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.75590551181102,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.57490704918237,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 159.56521739130434,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "d3d0398a57e49dd67d20101b2b5701db9b13d7dc",
          "message": "Add compilation mode filed to CcDebugInfo (#286)\n\nExpose the compilation mode a target was build under to the plugin, such that the plugin can suggest switching the compilation for debug runs.",
          "timestamp": "2026-10-29T20:30:59+01:00",
          "tree_id": "fa56df024d3ebf7cebc2d6d61514dd9f9ee15416",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/d3d0398a57e49dd67d20101b2b5701db9b13d7dc"
        },
        "date": 1793303297995,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.48598130841121,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.50427350427351,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.80871175650866,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 90.65420560747664,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.738636363636363,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.18331797093316,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.61538461538461,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.63817663817663,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.70605375192427,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.203389830508476,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.153663460822493,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.863945578231291,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.092412461951376,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.810650887573964,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.306122448979592,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.92692458663616,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 102.22222222222221,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 88.59154929577466,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 102.43857617328334,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 95.66929133858267,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.501742160278745,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.14203730272597,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.45070896729324,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 33.85826771653544,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.7132867132867,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.12068965517241,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.9909878631488,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 91.90283400809717,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.57142857142857,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.51572327044025,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.3252708429815,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25.11013215859031,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.481409001956946,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.029827315541601,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.532226245890667,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.607142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.10567514677103,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.5078369905956,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.53641011533634,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 174.54545454545453,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "633e89a56d31106be5c89a85117cb49f9ed6f1ed",
          "message": "Add platform info module (#287)\n\nA target can be build against a different platform then the host OS and atm there is no way for plugin code to check for which OS a target is build. This module checks the constraints of the target platform to determine what OS and architecture is used.\n\nIf required, we could add this module to the main aspect as well.",
          "timestamp": "2026-10-30T16:53:23+01:00",
          "tree_id": "abf17cb098db21f106599977e2432083371cbd82",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/633e89a56d31106be5c89a85117cb49f9ed6f1ed"
        },
        "date": 1793376714020,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.48598130841121,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.01136363636364,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.84147085235092,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.81395348837209,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.170454545454543,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.43504004717213,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 24.545454545454547,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.13953488372093,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.06837606837607,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.999926636955,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 93.45794392523365,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.54237288135593,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.702542854939825,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.427609427609427,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.247256585569518,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 15.476190476190476,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.306122448979592,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 29.016617330624843,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.89473684210526,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.65079365079364,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.41118051387353,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.38056680161942,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.32752613240418,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.99856527977044,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.249913430826055,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.6,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.80139372822299,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.70200573065902,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.33665248041015,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 96.10894941634241,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.767123287671232,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.315541601255887,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.298103934450936,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25.11013215859031,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.313725490196077,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.10691823899371,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.431422143721173,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.607142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 184.7358121330724,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 151.1773940345369,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.33468335869645,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 174.54545454545453,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "274481315+jetbrains-air[bot]@users.noreply.github.com",
            "name": "jetbrains-air[bot]",
            "username": "jetbrains-air[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "79482dc4bf183b3d13199667401419c7325b3577",
          "message": "Bump maven dependencies (#290)\n\n- org.jetbrains.kotlin:kotlin-metadata-jvm: 2.2.21 -> 2.4.21\n\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-11-02T09:33:46+01:00",
          "tree_id": "b36ec2c2e3a6690a97e2a53a14be8ac8c7015ed8",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/79482dc4bf183b3d13199667401419c7325b3577"
        },
        "date": 1793609586543,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.95327102803739,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.65439093484419,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.57994499437305,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.22792022792023,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.43329897552424,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 41.23711340206185,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 116.74418604651163,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.14124293785311,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.2270982609614,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 107,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.794612794612794,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.679630761277153,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.744712374398345,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.810650887573964,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.824915824915825,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 29.095679481822064,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 26.436781609195403,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.90861159929702,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.4971098265896,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.35157051297824,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 96,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.917975567190226,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.2378223495702,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.95344734900014,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 39.166666666666664,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.65377855887522,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.25433526011561,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.96179255627533,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 107.6923076923077,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.215686274509807,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.472527472527474,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.486206602745497,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.08695652173913,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.090019569471623,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.009404388714735,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.543738480320448,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.607142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.71428571428572,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.5078369905956,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.4966648789974,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 153.84615384615387,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "326afd3c208ce570ef86bb920df1da7e9fecfde9",
          "message": "Reinstate Scala Toolchain Rewrite (#289)\n\n* Reinstantiate Scala Toolchain rewriting\n\n... by partially reverting 0ca6ee1fdb15a601da49b81bd0cf1a64d1c22eaa.\nThis commit incorrectly assumed that the scala toolchain type would\nbe loaded from rules_scala. For scala, however, there is no such\nconstant, hence our moudle introudces a magic string constant, that\nhas to be rewritten.\n\n* Add test verifying that the scala toolchain declaration gets rewritten properly",
          "timestamp": "2026-11-02T10:15:38+01:00",
          "tree_id": "9aa4057dcd97ae19ceb614089fca87294d957f11",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/326afd3c208ce570ef86bb920df1da7e9fecfde9"
        },
        "date": 1793612073805,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.41860465116278,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.3943661971831,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.26346017200922,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 81.57894736842105,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.454545454545457,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.37734265992034,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 28.037383177570092,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 72.44318181818183,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.11318603221194,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 79.43925233644859,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.076923076923077,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.651877133105803,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.317076958948277,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.609467455621301,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.183123505671205,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 6.382978723404255,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.810650887573964,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.151515151515152,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.59194084860502,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.3555166374781,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.07359307359307,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.7917288204402,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 97.6,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.917975567190226,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.14203730272597,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.548820612971866,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.25919439579685,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.83908045977012,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 113.00556397497827,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 99.60629921259843,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.01960784313726,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.315541601255887,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.322797539446704,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 23.660714285714285,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.481409001956946,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.519561815336463,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.446475056080041,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.13215859030837,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 185.3515625,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 154.81832543443917,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.82136211125757,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 167.40088105726872,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "65a1e8a0e071dce093ea7ddcd528186f1a1c8294",
          "message": "Bump rules_python from 2.4.5 to 2.4.6 (#293)\n\n* Bump rules_python from 2.4.5 to 2.4.6\n\nBumps [rules_python](https://github.com/bazel-contrib/rules_python) from 2.4.5 to 2.4.6.\n- [Release notes](https://github.com/bazel-contrib/rules_python/releases)\n- [Changelog](https://github.com/bazel-contrib/rules_python/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/bazel-contrib/rules_python/compare/2.4.5...2.4.6)\n\n---\nupdated-dependencies:\n- dependency-name: rules_python\n  dependency-version: 2.4.6\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump rules_python from 2.4.5 to 2.4.6 for testing\n\n* bump BCR dependency\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-11-03T11:55:43+01:00",
          "tree_id": "232a70f90774ddd2ee0b4355f21eb2955082b96a",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/65a1e8a0e071dce093ea7ddcd528186f1a1c8294"
        },
        "date": 1793704653783,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.48837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.37110481586402,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.0065322642331,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 104,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.154929577464788,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 33.835829346384294,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 24.545454545454547,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.63739376770539,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.23638859838519,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 24.404761904761905,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.60544217687075,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 26.274486749355464,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.427609427609427,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.241459095184988,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 26.47058823529412,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.202702702702704,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.611679337220874,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 35.714285714285715,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.18038528896672,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.67241379310344,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.8096128428307,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 92.91338582677166,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.29824561403509,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.28530259365994,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.28326393793431,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.885245901639344,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.34380453752182,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.83931133428982,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.72166926173466,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 102.42914979757086,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.354207436399214,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.917981072555204,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.364663084583587,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 23.47826086956522,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.2578125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.166144200626958,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.656702979337346,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.732142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.328125,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.276295133438,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.8338971218168,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 162.9955947136564,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "58fbc691f7d3082920a9e008bafa2644f4364306",
          "message": "Bump rules_scala from 7.4.0 to 7.4.1 (#292)\n\n* Bump rules_scala from 7.4.0 to 7.4.1\n\nBumps [rules_scala](https://github.com/bazel-contrib/rules_scala) from 7.4.0 to 7.4.1.\n- [Release notes](https://github.com/bazel-contrib/rules_scala/releases)\n- [Commits](https://github.com/bazel-contrib/rules_scala/compare/v7.4.0...v7.4.1)\n\n---\nupdated-dependencies:\n- dependency-name: rules_scala\n  dependency-version: 7.4.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump rules_scala from 7.4.0 to 7.4.1 for testing\n\n* bump BCR dependency\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-11-03T11:56:42+01:00",
          "tree_id": "60b60cce916283c06bcdd4d99eafc1c148be4ee7",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/58fbc691f7d3082920a9e008bafa2644f4364306"
        },
        "date": 1793705897597,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.95348837209302,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.52124645892351,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.84576558427273,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 83.65384615384616,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.154929577464788,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 33.835829346384294,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 24.545454545454547,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.3541076487252,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.82634300911417,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 101.92307692307692,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.54237288135593,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.667997519726693,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 22.988505747126435,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.427609427609427,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.241459095184988,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.915254237288137,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.497702841171623,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 19.047619047619047,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.08695652173914,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.98855507868383,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.52349752423629,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.8,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.29824561403509,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.28530259365994,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.28326393793431,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.885245901639344,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.60945709281962,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.11815561959655,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.92475841531822,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 97.97570850202429,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.57142857142857,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.287066246056785,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.193277638343304,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.08695652173913,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.2578125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.166144200626958,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.656702979337346,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.732142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 184.54011741682973,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 153.32278481012656,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.5899582301878,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 164.31718061674007,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "820528433415427e50a21c5792c6b2bfd5bca527",
          "message": "Bump rules_foreign_cc from 0.16.0 to 0.17.0 (#291)\n\nBumps [rules_foreign_cc](https://github.com/bazel-contrib/rules_foreign_cc) from 0.16.0 to 0.17.0.\n- [Release notes](https://github.com/bazel-contrib/rules_foreign_cc/releases)\n- [Changelog](https://github.com/bazel-contrib/rules_foreign_cc/blob/main/NEWS.md)\n- [Commits](https://github.com/bazel-contrib/rules_foreign_cc/compare/0.16.0...0.17.0)\n\n---\nupdated-dependencies:\n- dependency-name: rules_foreign_cc\n  dependency-version: 0.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-03T13:34:20+01:00",
          "tree_id": "6a8ef19e04f4a0f3b2c4e25d5eec84f6f98e35a4",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/820528433415427e50a21c5792c6b2bfd5bca527"
        },
        "date": 1793710371380,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.48837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.72727272727273,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.54791390505999,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 85.45454545454545,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.154929577464788,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 33.835829346384294,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 24.545454545454547,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.75700934579439,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.7159090909091,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 115.82963640226198,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 110.00000000000001,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.162162162162163,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.318837025421594,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.427609427609427,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.241459095184988,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.810650887573964,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.254237288135593,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.722348778239777,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 108.08435852372584,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.9306358381503,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.56107518278257,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 96,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.29824561403509,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.28530259365994,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.28326393793431,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.885245901639344,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.28070175438596,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.97406340057637,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.73000352718019,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 107.78688524590163,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.962818003913892,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 26.84458398744113,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.350700170975493,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 28.125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.2578125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.166144200626958,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.656702979337346,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.732142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.69275929549903,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.0440251572327,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.76941247808006,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 170,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "274481315+jetbrains-air[bot]@users.noreply.github.com",
            "name": "jetbrains-air[bot]",
            "username": "jetbrains-air[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "47fba8e8e3a52a00540fd4153b521611d19cd757",
          "message": "Bump test Bazel versions (#294)\n\nbump test Bazel versions\n\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-11-04T14:49:09+01:00",
          "tree_id": "a82c9629932689dea5d714751c8173997cd6dcf5",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/47fba8e8e3a52a00540fd4153b521611d19cd757"
        },
        "date": 1793801462803,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.41860465116278,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.65439093484419,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.78433892753554,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 107,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.154929577464788,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 33.835829346384294,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 24.545454545454547,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.75700934579439,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.63739376770539,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.0999232736218,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.52941176470588,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.794612794612794,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.427621570612647,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 22.988505747126435,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.427609427609427,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.241459095184988,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.54054054054054,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.904182516903116,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 13.829787234042554,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.45724258289704,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.65129682997119,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.98429561477005,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 88.8,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.29824561403509,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.28530259365994,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.28326393793431,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.885245901639344,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.7132867132867,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 93.81294964028777,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.89689909159945,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 95.66929133858267,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.215686274509807,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.12006319115324,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.528371141049792,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.2578125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.166144200626958,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.656702979337346,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.732142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 188.0392156862745,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 154.43037974683546,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.45401111861307,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 174.54545454545453,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "274481315+jetbrains-air[bot]@users.noreply.github.com",
            "name": "jetbrains-air[bot]",
            "username": "jetbrains-air[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c3777ee1a1b58f58ce389c520cb5f4b3b7a17bfa",
          "message": "Bump test Bazel versions (#297)\n\nbump test Bazel versions\n\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-11-09T10:10:58+01:00",
          "tree_id": "1e2b7ecdfd2249f076f1cf1edffb929aead07ba0",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/c3777ee1a1b58f58ce389c520cb5f4b3b7a17bfa"
        },
        "date": 1794216565224,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.95348837209302,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.08781869688386,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.93711222235294,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.154929577464788,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 33.835829346384294,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 24.545454545454547,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.42372881355932,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.67233606689346,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 110.00000000000001,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.54237288135593,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.610209224251722,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.427609427609427,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.241459095184988,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.810650887573964,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.915254237288137,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.584462338659005,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 22.22222222222222,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.46853146853145,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.54727793696274,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.4181506192269,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 100.81967213114753,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.29824561403509,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.28530259365994,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.28326393793431,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.885245901639344,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.62717770034843,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.4080459770115,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.2272301049688,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 94.55252918287937,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.158512720156555,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.27272727272727,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.259369398515783,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.2578125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.166144200626958,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.656702979337346,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.732142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 188.4313725490196,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 153.45911949685535,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.86718924566833,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 164.31718061674007,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "274481315+jetbrains-air[bot]@users.noreply.github.com",
            "name": "jetbrains-air[bot]",
            "username": "jetbrains-air[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "798766fa043dfde13c3ef32875c43865386cdc5e",
          "message": "Bump maven dependencies (#298)\n\nbump dependencies\n\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-11-09T11:18:45+01:00",
          "tree_id": "96b90603e20bf069540ae5de0f4509346b513ccb",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/798766fa043dfde13c3ef32875c43865386cdc5e"
        },
        "date": 1794220637423,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.95327102803739,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.57954545454545,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.76498610632342,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 113.99999999999999,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.51401869158878,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.51282051282051,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.42850144870868,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 37,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.37613811692435,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.35294117647059,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.54237288135593,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.78816474866862,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.204081632653061,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.194899703720942,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 26.47058823529412,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.237288135593221,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 27.803797893800276,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.64335664335664,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.66187050359711,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.07018980509271,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 97.16599190283401,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.229422066549915,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.71757925072046,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.27834452763763,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.65182186234818,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.08406304728547,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.11399711399712,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.87068804868576,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 96.39999999999999,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.158512720156555,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.67295597484277,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.42575119031401,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 27.75330396475771,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.090019569471623,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.796208530805686,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.405544237314894,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.607142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 184.7358121330724,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 150.94043887147336,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.29073096580854,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 167.85714285714286,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dcc6f0a87aa981e40b0976091c7fecfa4c2d2a2f",
          "message": "Improve CI test stability by making the repository cache work better with test fixtures (#299)\n\nFixture builds on CI kept failing on network errors, even with a repository cache and an offline BCR copy configured. The cache didn't work for the nested test builds in three ways:\n\n- Windows didn't keep the cache between runs. The test worker used ~/.cache/bazel-repo, but setup-bazel saves <output-base>-repo on Windows.\n\n- The cache stopped growing. The cache key only hashed the root MODULE.bazel. Once main saved a cache, it was never updated for new fixture module versions or Bazel versions.\n\n- rules_scala 7.1.6 source jars can't be cached. They have no checksums, so Bazel always downloads them.",
          "timestamp": "2026-11-09T12:38:44+01:00",
          "tree_id": "841acc5f792a42d9bc8e9ec9455143dfe5e697c7",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/dcc6f0a87aa981e40b0976091c7fecfa4c2d2a2f"
        },
        "date": 1794225422948,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.41860465116278,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.86363636363636,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.85607339661932,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 90.9090909090909,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.51401869158878,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.51282051282051,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.42850144870868,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 37,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.56818181818183,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.23750413675285,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 76.92307692307693,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.52941176470588,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.203389830508476,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.52350909376525,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.204081632653061,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.194899703720942,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.915254237288137,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.62928783304569,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.90861159929702,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.21789321789322,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.36757374150471,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 100.81967213114753,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.229422066549915,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.71757925072046,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.27834452763763,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.65182186234818,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 109.34256055363323,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.00713266761768,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 109.80339265655863,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.158512720156555,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 26.84458398744113,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.675845197606233,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 23.348017621145374,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.090019569471623,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.796208530805686,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.405544237314894,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.607142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.49706457925637,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 151.49136577708006,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.40877725500368,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 164.31718061674007,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7713a14c595e6fa769890fbd3541dabfbeb65a06",
          "message": "Bump bazel 10 to 10.0.0rc3 (#300)",
          "timestamp": "2026-11-11T17:21:33+01:00",
          "tree_id": "591dabccc9d878a115abe27d292e5499d689df80",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/7713a14c595e6fa769890fbd3541dabfbeb65a06"
        },
        "date": 1794415381882,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.88372093023256,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.52124645892351,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.73552236449285,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 90.65420560747664,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.51401869158878,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.51282051282051,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.42850144870868,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 37,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 116.66666666666667,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.63739376770539,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.25928308545235,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 99.03846153846155,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.35294117647059,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.794612794612794,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 23.976599821158437,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 15.476190476190476,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.204081632653061,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.194899703720942,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.151515151515152,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.893623313817525,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 26.436781609195403,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 105.01730103806229,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 88.85714285714286,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 105.22082828133091,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 90.1639344262295,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.229422066549915,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.71757925072046,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.27834452763763,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.65182186234818,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.9298245614035,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.10982658959537,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.63466654478383,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 98.4251968503937,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.962818003913892,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.11598746081505,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.14820899415456,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 23.348017621145374,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.090019569471623,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.796208530805686,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.405544237314894,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.607142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.27450980392157,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 153.30188679245282,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 187.00867141422665,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 167.2811059907834,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "71b3ba62c9e0051355d22b14580cdec21b4f433a",
          "message": "Report tool dependencies of genrules (#301)\n\n* Update MODULE.bazel.lock\n\n* Support collecting tool dependencies\n\n* For genrule, also report tool dependencies\n\n* Add test on genrule-related information",
          "timestamp": "2026-11-13T17:41:11+01:00",
          "tree_id": "86b68e063a22c0a9071f86d0d5cc056ce4038e90",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/71b3ba62c9e0051355d22b14580cdec21b4f433a"
        },
        "date": 1794589374437,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.95348837209302,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.01136363636364,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.78902911634769,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 81.57894736842105,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.348837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.491525423728813,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 33.88163399546592,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 21.818181818181817,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 74.15730337078652,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.64388281840183,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 81.57894736842105,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.1290820121137,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 3.1914893617021276,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.308521612111239,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.218934911242602,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.54054054054054,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.817905293457358,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 18.88888888888889,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.89473684210526,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.22766570605188,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.54899597813517,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 94.09448818897637,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.98601398601399,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.04597701149425,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.88681724129941,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 35.22267206477733,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.08406304728547,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.97406340057637,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.27654930967415,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 105.26315789473684,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.823529411764703,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 26.64576802507837,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.5017422832686,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 24.782608695652176,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.705882352941178,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.385826771653544,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.974534774469825,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.267857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 187.2549019607843,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.03761755485894,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.29720627803138,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 164.31718061674007,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "deb98d3a30df9e31d78a18ba710c08d5cb0a3a74",
          "message": "Bump rules_python from 2.4.6 to 2.5.1 (#304)\n\n* Bump rules_python from 2.4.6 to 2.5.1\n\nBumps [rules_python](https://github.com/bazel-contrib/rules_python) from 2.4.6 to 2.5.1.\n- [Release notes](https://github.com/bazel-contrib/rules_python/releases)\n- [Changelog](https://github.com/bazel-contrib/rules_python/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/bazel-contrib/rules_python/compare/2.4.6...2.5.1)\n\n---\nupdated-dependencies:\n- dependency-name: rules_python\n  dependency-version: 2.5.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump rules_python from 2.4.6 to 2.5.1 for testing\n\n* bump BCR dependency\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-11-17T15:13:26+01:00",
          "tree_id": "e4dafd1a99777ab5a22bfbe8484004d13f8f0dfb",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/deb98d3a30df9e31d78a18ba710c08d5cb0a3a74"
        },
        "date": 1794926130290,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.95327102803739,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.93767705382436,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.1287123057782,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 107,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.81395348837209,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.113314447592067,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.265291003059275,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 24.545454545454547,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.69158878504673,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.85227272727273,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 117.30847909422512,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.35294117647059,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.162162162162163,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.30243286224422,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 4.444444444444445,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.357753519416239,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.878378378378377,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.65210992125542,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.96864111498259,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.24712643678161,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.85074127313987,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 104.16666666666667,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.26086956521739,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.0945558739255,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.491984614865174,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.65182186234818,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.45614035087719,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.82997118155619,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 113.0473032898497,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 99.18032786885246,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.158512720156555,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.11598746081505,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.13463322003005,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 31.818181818181817,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.090019569471623,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.564668769716087,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.305658764975371,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.909090909090908,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 187.67123287671234,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 151.4866979655712,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.17680694667374,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 165.2173913043478,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6a0dc09009ca50e79f3cecf6bc22e2a420f8f6e1",
          "message": "Bump rules_cc from 0.2.27 to 0.2.28 (#303)\n\nBumps [rules_cc](https://github.com/bazelbuild/rules_cc) from 0.2.27 to 0.2.28.\n- [Release notes](https://github.com/bazelbuild/rules_cc/releases)\n- [Commits](https://github.com/bazelbuild/rules_cc/compare/0.2.27...0.2.28)\n\n---\nupdated-dependencies:\n- dependency-name: rules_cc\n  dependency-version: 0.2.28\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-18T13:36:15+01:00",
          "tree_id": "f1b5a9269aeb119d578651f30256dd6b25f1c6da",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/6a0dc09009ca50e79f3cecf6bc22e2a420f8f6e1"
        },
        "date": 1795006709956,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.41860465116278,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.31638418079096,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.59794816619943,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 76.92307692307693,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.81395348837209,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.113314447592067,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.265291003059275,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 24.545454545454547,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.67441860465115,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.63739376770539,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.91138866786119,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 107,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.601292331439193,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 8.045977011494253,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.357753519416239,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.202702702702704,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.16096908342263,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 23.809523809523807,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 108.43585237258348,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 90.63400576368876,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.67698532455132,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.26086956521739,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.0945558739255,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.491984614865174,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.65182186234818,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.28070175438596,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.68587896253602,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.7104154023302,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.01960784313726,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.488151658767773,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.355820530390016,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 23.348017621145374,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.090019569471623,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.564668769716087,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.305658764975371,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.909090909090908,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 184.7358121330724,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 151.41065830721004,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.29541777256205,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 145.08928571428572,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a2dc9bdd3f75f135b1a79695fb8685f2fdb6362",
          "message": "Add output group for CC_TOOLS (#306)\n\n* Add new output group for CC_TOOLS\n\n... together with the infrastructure for defining tool outputs. As\nthe promise is that the build output group is enough for all code\ninsight, tools always get added to that output group as well.\n\n* test infra: support requesting CC_TOOLS in tests\n\n* Add basic test for handling generated tool chains",
          "timestamp": "2026-11-19T12:46:45+01:00",
          "tree_id": "f90c9416afa49ea4164e4680c8a2d0e68e0498d4",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/7a2dc9bdd3f75f135b1a79695fb8685f2fdb6362"
        },
        "date": 1795089984685,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 114.41860465116278,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 72.88135593220339,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.95672529326677,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 96.15384615384616,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.8300283286119,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 33.928635149012685,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.61538461538461,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.2093023255814,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 72.72727272727273,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.55538387828601,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 104,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.5,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.686047236296414,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 8.045977011494253,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.367635314211674,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 3.1914893617021276,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 28.57142857142857,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 16.3265306122449,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 30.01049258453834,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 6.382978723404255,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.10820244328099,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.66187050359711,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.84658040593152,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 96,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.64912280701755,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.62193362193362,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.38729423391895,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.34380453752182,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.2589928057554,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.2693264956103,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 93.92712550607287,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.7109375,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.27272727272727,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.21843053837553,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 23.348017621145374,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.090019569471623,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.852664576802509,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.554399543627527,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.267857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 188.62745098039215,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 153.5321821036107,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 187.69572554980186,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 172.32142857142858,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0179050224cf355b6735c4a17281d77c2d408c5b",
          "message": "Extend apple support test to all Bazel versions (#305)",
          "timestamp": "2026-11-19T17:21:23+01:00",
          "tree_id": "889e5a8659bedda04ab120d45d8dfd5c1e617e91",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/0179050224cf355b6735c4a17281d77c2d408c5b"
        },
        "date": 1795106381452,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 115.42056074766356,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.65439093484419,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 114.12018323211426,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 93.45794392523365,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.8300283286119,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 33.928635149012685,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.61538461538461,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 117.75700934579439,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.3541076487252,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 116.78999966210138,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 78.94736842105263,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 16.89189189189189,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.478823753902578,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 4.444444444444445,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.367635314211674,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 3.1914893617021276,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.915254237288137,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.674808425595224,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 13.829787234042554,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.27177700348432,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.6829268292683,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.64583776710359,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 92.21789883268482,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.64912280701755,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.62193362193362,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.38729423391895,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 110.97560975609757,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.56509298998569,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 111.23719612636486,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.411764705882355,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.11598746081505,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.329484824598964,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.090019569471623,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.852664576802509,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.554399543627527,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.267857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.49706457925637,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.6813880126183,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 185.69962351104553,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 143.5897435897436,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "274481315+jetbrains-air[bot]@users.noreply.github.com",
            "name": "jetbrains-air[bot]",
            "username": "jetbrains-air[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "15f3236f877a39f1b0a753f9d2048c6dd9526712",
          "message": "Bump maven dependencies (#308)\n\nbump dependencies\n\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-11-23T09:48:31+01:00",
          "tree_id": "c11105ea135b3e911db1aa95946be16b41597442",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/15f3236f877a39f1b0a753f9d2048c6dd9526712"
        },
        "date": 1795425017468,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.48837209302324,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.37110481586402,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.71944875854784,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 85.45454545454545,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 19.8300283286119,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 33.928635149012685,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.61538461538461,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.22429906542055,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 76.42045454545455,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 118.32751924505925,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 101.92307692307692,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.5,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.60362404650242,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.367635314211674,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 3.1914893617021276,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.864864864864865,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.770817347111567,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 22.988505747126435,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.09756097560977,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.96556671449068,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.66870697040196,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 91.73228346456693,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.64912280701755,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.62193362193362,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.38729423391895,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 113.1810193321617,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 97.54335260115607,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 113.45544594379462,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 93.30708661417323,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.962818003913892,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.586206896551722,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.388839560860642,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.090019569471623,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.852664576802509,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.554399543627527,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.267857142857142,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 186.07843137254903,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 154.58860759493672,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.45875149697133,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 164.31718061674007,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f1e668e9050589f7b14ebba619ed02d02f29ba66",
          "message": "actions.expand_env: fix doc string (#311)",
          "timestamp": "2026-11-27T11:36:13+01:00",
          "tree_id": "6988616565f870cd703124c128d620afc1147041",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/f1e668e9050589f7b14ebba619ed02d02f29ba66"
        },
        "date": 1795777008086,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 113.95348837209302,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 73.1638418079096,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 113.947050217153,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 35.981308411214954,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.113314447592067,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 34.711569747929154,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.57943925233645,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 118.13953488372093,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 75.63739376770539,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 118.01219971570849,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 79.48717948717949,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 21.764705882352942,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.88135593220339,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 23.659982294444774,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 4.444444444444445,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.117647058823529,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.764309764309765,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.232669854285096,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.218934911242602,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.202702702702704,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.46594519348323,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 30.952380952380953,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.16783216783216,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.1090387374462,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.43912124863218,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.8,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.229422066549915,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.47701149425287,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.21584216631964,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 38.114754098360656,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.8881118881119,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.54676258992806,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.2166565109635,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 91.43968871595331,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.767123287671232,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.315541601255887,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.354291449484215,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.431718061674008,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.50980392156863,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.166144200626958,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.705825861829325,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.607142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 187.08414872798434,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 152.19435736677116,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 186.0531426625843,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 174.54545454545453,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a8b9a73b2111db7e12429f8995b3ef923b65db05",
          "message": "Bump buildifier_prebuilt from 10.1.0 to 10.2.0 (#309)\n\nBumps [buildifier_prebuilt](https://github.com/keith/buildifier-prebuilt) from 10.1.0 to 10.2.0.\n- [Release notes](https://github.com/keith/buildifier-prebuilt/releases)\n- [Commits](https://github.com/keith/buildifier-prebuilt/compare/10.1.0...10.2.0)\n\n---\nupdated-dependencies:\n- dependency-name: buildifier_prebuilt\n  dependency-version: 10.2.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-27T11:40:18+01:00",
          "tree_id": "0b455054ddabf333bcce8f0219729de31f76cd6f",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/a8b9a73b2111db7e12429f8995b3ef923b65db05"
        },
        "date": 1795778420266,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 121.49532710280373,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 76.33802816901408,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 119.95976027763295,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 105.76923076923077,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.06976744186046,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.727272727272727,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 38.03716485703399,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 44,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 128.8372093023256,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 82.38636363636364,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 128.67883853900523,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 96.49122807017544,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 21.764705882352942,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.220338983050848,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 23.95124773857716,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 18.88888888888889,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.508474576271185,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.76830564605204,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.202702702702704,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.444730424203502,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 19.047619047619047,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 109.82456140350878,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 95.37572254335261,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 110.30637110117148,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 105.32786885245902,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.608695652173914,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.2378223495702,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.81100367572513,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.6,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.89198606271778,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 94.84978540772532,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 113.44357385393637,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 99.60629921259843,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.549902152641877,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.94348508634223,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.27292161960829,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 33.63636363636363,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 15.294117647058824,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.657770800627944,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.453263090957932,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.607142857142858,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 213.89432485322897,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 175.35321821036106,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 214.681118208122,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 194.64285714285714,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "55288842+gottagofaster236@users.noreply.github.com",
            "name": "Lev Leontev",
            "username": "gottagofaster236"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "980363c96ff6bf6690cd3421fedb3d5faf0bf99d",
          "message": "Add Go debug aspect for consistency with C++ (#312)",
          "timestamp": "2026-11-27T14:22:56+01:00",
          "tree_id": "de06f28877c53bb7662fd54faa6dffb3ef40f19c",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/980363c96ff6bf6690cd3421fedb3d5faf0bf99d"
        },
        "date": 1795787083827,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 120.46511627906978,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.62039660056658,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.1425800449359,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 113.99999999999999,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.25233644859813,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.443181818181817,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.895519727927876,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 22.807017543859647,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 129.7674418604651,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 84.61538461538461,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 130.35004588132327,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 115.38461538461537,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.54237288135593,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.899434143343495,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 22.988505747126435,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.792899408284024,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.597093722748639,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 19.047619047619047,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 26.627218934911244,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.864864864864865,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 27.786217009171782,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 18.88888888888889,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 110.35087719298247,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.21789321789322,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 111.24952937678954,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 96.8503937007874,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.26701570680628,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.572453371592545,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.26910114453129,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 34.8,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 114.3859649122807,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 95.6896551724138,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 114.79572986802454,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 94,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.74294670846395,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.1231116372246,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 29.464285714285715,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.87279843444227,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.322884012539186,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.126254588983237,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.434782608695652,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 218.0392156862745,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 178.49293563579278,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 218.55336439427222,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 192.51101321585904,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "05bd3642761eb0a3958e6e1059d7d38d69605236",
          "message": "Reduce MacOS CI to the bare minimum (#313)\n\nGiven that we routinely run out of disk space on our MacOS runners,\nreduce the CI there to the most Mac-specific tests so that we get\nat least a signal for those.",
          "timestamp": "2026-11-30T16:07:43+01:00",
          "tree_id": "df1bf04223d657011623ed4f0cb5c4cbb6ee78f7",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/05bd3642761eb0a3958e6e1059d7d38d69605236"
        },
        "date": 1796052572379,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 121.49532710280373,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.8409090909091,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.05619023223075,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 94.54545454545455,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.25233644859813,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.443181818181817,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.895519727927876,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 22.807017543859647,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 128.8372093023256,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 82.95454545454545,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 128.46778067777052,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 91.45299145299145,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.52941176470588,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.131313131313133,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.87947359789569,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.792899408284024,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.597093722748639,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 19.047619047619047,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.218934911242602,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.54054054054054,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.408301445098022,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 10.638297872340425,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 109.44055944055944,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.65129682997119,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 110.24005773610146,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.8,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.26701570680628,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.572453371592545,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.26910114453129,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 34.8,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 114.03508771929825,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.1038961038961,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 114.62477510216812,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 97.27626459143968,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.549902152641877,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.89968652037618,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.117635741596406,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 30.454545454545457,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.87279843444227,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.322884012539186,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.126254588983237,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.434782608695652,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 215.8203125,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 176.05633802816902,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 216.87938867346404,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 207.37327188940094,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "274481315+jetbrains-air[bot]@users.noreply.github.com",
            "name": "jetbrains-air[bot]",
            "username": "jetbrains-air[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "28df9fa21b942d038234be9841744af0404dd27e",
          "message": "Bump maven dependencies (#315)\n\norg.jetbrains.kotlin:kotlin-metadata-jvm: 2.4.21 -> 2.5.0",
          "timestamp": "2026-12-07T09:57:06+01:00",
          "tree_id": "03d5757bb880138d76579b015421fe8a2e98c344",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/28df9fa21b942d038234be9841744af0404dd27e"
        },
        "date": 1796634977796,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 121.49532710280373,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 76.8361581920904,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.81515322715919,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 105.76923076923077,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.06976744186046,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.727272727272727,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.808666423090976,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.57943925233645,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 129.30232558139534,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 80.89887640449437,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 128.60749967637872,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 115.38461538461537,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.88135593220339,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.723460572170687,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.609467455621301,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.664236290464485,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.810650887573964,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.54054054054054,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.48147406931402,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 108.93169877408056,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.10473457675752,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 109.20235982263269,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 101.6,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.47487001733102,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.43287314086841,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 111.76470588235294,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 94.43651925820257,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 112.3936738837535,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 102.36220472440945,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.94348508634223,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.234910797786924,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 33.63636363636363,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.87279843444227,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.166144200626958,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.083700201374079,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 7.391304347826087,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 218.19960861056754,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 178.2334384858044,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 217.38118401431586,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 158.48214285714286,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "976b20cf037124317cc3b44d62cce065334c587d",
          "message": "Include implicit deps proto java (#314)\n\n* Update MODULE.bazel.lock\n\n* Move proto-related module earlier in the order\n\nAs they do not depend on any other modules, they can run first.\nMoving them earlier allows language-modules to test if the target\nis a proto-related target and do special handling for them (e.g.,\nincluding the required run time).\n\nAlso, make proto targets identify themselves internally.\n\n* For leaf proto java targets, consider transitive dependencies as own\n\nAll generated java proto libraries have a dependency on protobuf's libcore.jar\nproviding common functionality. This dependency, however, is not implemented\nas a target-to-target dependency, but the respective jars simply appear in the\nprovider. Therefore, as there is no other target to attribute those jars to,\nthese jars have to be attributed to the proto target itself, at least for\nleaf targets.\n\n* Test: add basic sanity check for including infra jars on proto\n\nAdd a basic sanity check to verify that the proto infra jars are\nadded precisely to the leaf proto targets (when instantiated by\nthe java_proto_aspect).",
          "timestamp": "2026-12-07T10:57:32+01:00",
          "tree_id": "a3b1dfb8814ca5e0f6319c02a8d238f9173a2eb5",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/976b20cf037124317cc3b44d62cce065334c587d"
        },
        "date": 1796638740824,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 121.02803738317758,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.40112994350282,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 121.63040472560596,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 90.9090909090909,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.53488372093023,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.727272727272727,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 38.11309529771731,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 40,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 130.2325581395349,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 83.56940509915015,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 129.43393036949612,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 111.53846153846155,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.54237288135593,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.659959287520774,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.16949152542373,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.546201107913284,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 0,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 14.576271186440678,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.67519506429671,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 109.84182776801406,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 95.23121387283237,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 110.25482909547834,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 93.11740890688259,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.850174216027874,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.3810888252149,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.98868548993539,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 114.18563922942207,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.39769452449568,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 114.81049140756751,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 111.88524590163935,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.78649921507064,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.17841724799979,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 30.454545454545457,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.87279843444227,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.695924764890282,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.194953715754167,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 8.695652173913043,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 214.48140900195693,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 173.98119122257054,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 213.5263500559451,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 163.39285714285714,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "34884977+Krystian20857@users.noreply.github.com",
            "name": "Krystian20857",
            "username": "Krystian20857"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7257a922ac7683d5ef1481017d4f28f15def0e21",
          "message": "BAZEL-3928 bazel: map protobuf virtual include sources to real sources (#317)",
          "timestamp": "2026-12-08T10:19:58+01:00",
          "tree_id": "3bede7b1b309f50af1bbb57d7b97bc16586e1d50",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/7257a922ac7683d5ef1481017d4f28f15def0e21"
        },
        "date": 1796722873485,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 121.02803738317758,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 76.8361581920904,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 119.78740726671295,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 90.35087719298247,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 40.18691588785047,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.727272727272727,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 38.15741868841748,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 22.807017543859647,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 129.30232558139534,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 83.52272727272727,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 129.46466291877695,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 117,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.52941176470588,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.837837837837837,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.369004262593318,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 19.047619047619047,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.320634660814372,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": -4.25531914893617,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.058823529411764,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.54054054054054,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.54473978670663,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 6.382978723404255,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 104.09556313993174,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 88.02816901408451,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 104.50266410403879,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 78.59922178988327,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.36805555555556,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.81027104136947,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.31968001617084,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 32.677165354330704,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 114.23550087873463,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 98.4126984126984,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 114.36422395171064,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 106.47773279352226,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.94348508634223,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.38183493605471,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 24.782608695652176,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.87279843444227,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.166144200626958,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.171627401690188,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.215859030837004,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 218.00391389432488,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 176.60910518053373,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 217.08367522958963,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 168.30357142857142,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d6bea6a37c59628c9cdfbf76340b288354988b45",
          "message": "Bump rules_python from 2.5.1 to 2.5.2 (#318)\n\n* Bump rules_python from 2.5.1 to 2.5.2\n\nBumps [rules_python](https://github.com/bazel-contrib/rules_python) from 2.5.1 to 2.5.2.\n- [Release notes](https://github.com/bazel-contrib/rules_python/releases)\n- [Changelog](https://github.com/bazel-contrib/rules_python/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/bazel-contrib/rules_python/compare/2.5.1...2.5.2)\n\n---\nupdated-dependencies:\n- dependency-name: rules_python\n  dependency-version: 2.5.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump rules_python from 2.5.1 to 2.5.2 for testing\n\n* bump BCR dependency\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-12-08T11:52:38+01:00",
          "tree_id": "271d1204d222f1a1701857369476387467bbbbe6",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/d6bea6a37c59628c9cdfbf76340b288354988b45"
        },
        "date": 1796728291747,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 121.02803738317758,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 78.125,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.13385153088676,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.719626168224295,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.727272727272727,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.91267717428653,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 31.73076923076923,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 130.37383177570095,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 81.46067415730337,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 129.09784297827096,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 102.803738317757,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.643051404923526,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 15.476190476190476,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.117647058823529,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.738583279955597,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.810650887573964,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.878378378378377,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.64401838737347,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 109.24956369982549,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 94.68390804597702,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 109.56948544419909,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 95.66929133858267,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.824561403508774,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 34.00576368876081,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.83818964777671,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.65182186234818,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 112.36933797909407,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 94.56366237482118,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 113.14346449522439,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 104.0485829959514,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.9412915851272,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.056426332288403,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.1410064290375,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 30.454545454545457,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 15.0390625,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.71585557299843,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.927011064340107,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 16.071428571428573,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 217.80821917808217,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 178.54889589905363,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 217.1385842712923,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 160.43478260869566,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5d6ae587fc02020ee1102396a6fe5cc6dc0beee2",
          "message": "Also test rules_java version 10 (#321)\n\n* Also test rules_java version 10\n\nAs version 10 of rules_java is incompatible with bazel 7 restrict\njava tests in general to bazel 8 and higher, while having selected\ntests also for bazel 7.\n\n* test_fixture: all specification of multiple fixtures\n\n... and use this to combine tests.",
          "timestamp": "2026-12-08T15:09:02+01:00",
          "tree_id": "afec632c422a9fbb8201fbb56e8120d062dd44af",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/5d6ae587fc02020ee1102396a6fe5cc6dc0beee2"
        },
        "date": 1796740125357,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 120.46511627906978,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 76.12359550561798,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.13978615725647,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.719626168224295,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.727272727272727,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.91267717428653,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 31.73076923076923,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 130.8411214953271,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 83.28611898016997,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 129.6512284230338,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 111.53846153846155,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.203389830508476,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.558318043813795,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.117647058823529,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.738583279955597,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.647058823529413,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.100671140939598,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.798450217069245,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 18.88888888888889,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 109.82456140350878,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.36311239193084,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 110.23141144743262,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.824561403508774,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 34.00576368876081,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.83818964777671,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.65182186234818,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 115.11423550087873,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 96.10951008645533,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 115.1541490940969,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 106.07287449392713,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.74559686888454,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.89968652037618,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.069457501187102,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 22.64957264957265,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 15.0390625,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.71585557299843,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.927011064340107,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 16.071428571428573,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 216.40625,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 176.36932707355243,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 217.056346598979,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 179.29515418502203,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "114250114+hb-man@users.noreply.github.com",
            "name": "Dan",
            "username": "hb-man"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2e969d16b97396d9980e1f1dd2f3c91bf696b32b",
          "message": "Pin bazel_features in LLVM test fixtures (#323)\n\nThe resolved bazel_features version is part of the repo contents cache\nkey of the LLVM repository. Fixtures with different module sets resolve\ndifferent bazel_features versions, so the shared repo contents cache\nkeeps one unpacked LLVM (~8 GB on macOS) per resolved version. On the\ncurrent fixture set this gives 17 LLVM copies for Bazel 8-10, which is\nthe main reason the macOS runners run out of disk space.\n\nPinning bazel_features to 1.55.0 (the highest version required by a\nfixture module, rules_java 10.0.0) reduces this to 5 copies: one per\nBazel version, plus one more for Bazel 8 and 9 for fixtures that set\n--incompatible_autoload_externally.",
          "timestamp": "2026-12-10T12:29:58+01:00",
          "tree_id": "64c04c9e692a6e134f008566f5c730e2785b9805",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/2e969d16b97396d9980e1f1dd2f3c91bf696b32b"
        },
        "date": 1796903416148,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 120,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.40112994350282,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.17850499985019,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 113.99999999999999,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.719626168224295,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.727272727272727,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.91267717428653,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 31.73076923076923,
            "unit": "%"
          },
          {
            "name": "bazel:used-heap-size-after-gc",
            "value": 129.30232558139534,
            "unit": "%"
          },
          {
            "name": "bazel:peak-heap-size",
            "value": 83.0028328611898,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_used",
            "value": 128.4420244864166,
            "unit": "%"
          },
          {
            "name": "bazel:analysis_heap_committed",
            "value": 102.803738317757,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.97247426110244,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.117647058823529,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.738583279955597,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote:used-heap-size-after-gc",
            "value": 27.810650887573964,
            "unit": "%"
          },
          {
            "name": "bbremote:peak-heap-size",
            "value": 15.151515151515152,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_used",
            "value": 28.679855034008284,
            "unit": "%"
          },
          {
            "name": "bbremote:analysis_heap_committed",
            "value": 26.436781609195403,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 108.7260034904014,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 94.12607449856733,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 109.466466781843,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.824561403508774,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 34.00576368876081,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.83818964777671,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.65182186234818,
            "unit": "%"
          },
          {
            "name": "intellij:used-heap-size-after-gc",
            "value": 114.03508771929825,
            "unit": "%"
          },
          {
            "name": "intellij:peak-heap-size",
            "value": 98.84393063583815,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_used",
            "value": 114.24676079884897,
            "unit": "%"
          },
          {
            "name": "intellij:analysis_heap_committed",
            "value": 104.50819672131149,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.74559686888454,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.472527472527474,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.173622371897068,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 15.0390625,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.71585557299843,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.927011064340107,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 16.071428571428573,
            "unit": "%"
          },
          {
            "name": "pigweed:used-heap-size-after-gc",
            "value": 214.09001956947162,
            "unit": "%"
          },
          {
            "name": "pigweed:peak-heap-size",
            "value": 173.66771159874608,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_used",
            "value": 213.14894054124167,
            "unit": "%"
          },
          {
            "name": "pigweed:analysis_heap_committed",
            "value": 189.4273127753304,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2bac99d00e165a7033675e8897e9ab8b476b03f0",
          "message": "Drop the sync output group (#322)\n\n* Drop SYNC group\n\n... while keeping the symbol (defined but ignored) to keep the\nAPI stable. Experience has confirmed that there are no benefits\nin requesting non-generated files in an output group. By the way\nbazel's fetching works, we have those files already.\n\n* benchmark: drop tests including the sync output group\n\nGiven that the sync group is empty now (and not requested at head,\nnor by default at older branches), there is no value in measuring\nthe performance overhead of requesting this empty group.\n\nFor continuity of the benchmark data, keep the name of the tests\nand data files as they are, even though the name \"-nosync\" is no\nlonger very meaning full, given that all benchmarks we still run\nignore the sync group.\n\n* CI: ensure host tools we test for are present",
          "timestamp": "2026-12-10T14:14:02+01:00",
          "tree_id": "6b62063247d73f1224f3fbc040ddca8e53ed8e49",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/2bac99d00e165a7033675e8897e9ab8b476b03f0"
        },
        "date": 1796909516585,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 120.93023255813952,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.62039660056658,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.24820863313374,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 102.803738317757,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.06976744186046,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.033898305084744,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.34043808520014,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 38.46153846153847,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.076923076923077,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.5,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.54892732117626,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 23.809523809523807,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 12.941176470588237,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.427609427609427,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 13.7219406619011,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 110.36906854130054,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 95.38239538239537,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 110.61691593792962,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 83.07086614173228,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.404553415061294,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 34.00576368876081,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.60399735295795,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 31.496062992125985,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.607843137254903,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.79746835443038,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.009191614140175,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 29.464285714285715,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.2578125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.009404388714735,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.682721888505565,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.434782608695652,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8dc20a31e2e0d43f68cafafb98507d03f27bbf00",
          "message": "make bazel_features a test_module_dep pulled in by toolchains_llvm (#324)",
          "timestamp": "2026-12-11T11:09:42+01:00",
          "tree_id": "4cb84930fda41275bae559e794867b9c41b830fa",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/8dc20a31e2e0d43f68cafafb98507d03f27bbf00"
        },
        "date": 1796984783209,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 119.44444444444444,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.33711048158641,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.1026912993185,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 108.65384615384615,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.06976744186046,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.033898305084744,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.34043808520014,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 38.46153846153847,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.835702705793928,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 12.941176470588237,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.427609427609427,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 13.7219406619011,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 109.3145869947276,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 95.07959479015919,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 110.08196413721588,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 90.2834008097166,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.404553415061294,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 34.00576368876081,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.60399735295795,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 31.496062992125985,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.80392156862745,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.429467084639498,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.935729325335448,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 29.464285714285715,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.2578125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.009404388714735,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.682721888505565,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.434782608695652,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "114250114+hb-man@users.noreply.github.com",
            "name": "Dan",
            "username": "hb-man"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5bb49bdf93baf48f5f128a05e626865783960238",
          "message": "Revert \"Reduce MacOS CI to the bare minimum\" (#325)\n\n* Revert \"Reduce MacOS CI to the bare minimum (#313)\"\n\nThis reverts commit 05bd3642761eb0a3958e6e1059d7d38d69605236.\n\n* Update the apt package index before installing Linux CI dependencies",
          "timestamp": "2026-12-11T18:48:31+01:00",
          "tree_id": "ee9a15029154d2da67d32c3f6407090d1caa9c75",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/5bb49bdf93baf48f5f128a05e626865783960238"
        },
        "date": 1797012498953,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 120.46511627906978,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.33711048158641,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 121.01562198077912,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 97.27272727272728,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.06976744186046,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.033898305084744,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.34043808520014,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 38.46153846153847,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.076923076923077,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.559322033898304,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.46972451271309,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 12.941176470588237,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.427609427609427,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 13.7219406619011,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.65217391304347,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.26647564469914,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.68603731800694,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 88.4,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.404553415061294,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 34.00576368876081,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.60399735295795,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 31.496062992125985,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.411764705882355,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.593996840442337,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.971449598035818,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 22.026431718061673,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.2578125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.009404388714735,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.682721888505565,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.434782608695652,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "274481315+jetbrains-air[bot]@users.noreply.github.com",
            "name": "jetbrains-air[bot]",
            "username": "jetbrains-air[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "799d746c89a5cb4e213597f8f889923fb111f003",
          "message": "Bump maven dependencies (#326)\n\ncom.fasterxml.jackson.core:jackson-databind: 2.23.0 -> 2.23.1",
          "timestamp": "2026-12-14T09:06:41+01:00",
          "tree_id": "fb16c7f89a7beba119f44fcb5fc75c25ce9899cf",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/799d746c89a5cb4e213597f8f889923fb111f003"
        },
        "date": 1797236725175,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 120.46511627906978,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 76.61971830985915,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.22148251762965,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 40.18691588785047,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 21.75141242937853,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.6195128410512,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 30.8411214953271,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.925170068027212,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.660613601008336,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.52003704184579,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 108,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.53515064562411,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.49786066531021,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 97.57085020242914,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.54166666666667,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.95292439372325,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.378004809351246,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 34.8,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.158512720156555,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.429467084639498,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.77575118437495,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25.11013215859031,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.677103718199607,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.558869701726843,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.982935162123546,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 8.81057268722467,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8905d308ca6a625a5d2e042ae6f7ce6c1213ed52",
          "message": "Bump rules_cc from 0.2.28 to 0.2.29 (#319)\n\n* Bump rules_cc from 0.2.28 to 0.2.29\n\nBumps [rules_cc](https://github.com/bazelbuild/rules_cc) from 0.2.28 to 0.2.29.\n- [Release notes](https://github.com/bazelbuild/rules_cc/releases)\n- [Commits](https://github.com/bazelbuild/rules_cc/compare/0.2.28...0.2.29)\n\n---\nupdated-dependencies:\n- dependency-name: rules_cc\n  dependency-version: 0.2.29\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump rules_cc from 0.2.27 to 0.2.29 for testing\n\n* bump BCR dependency\n\n* bump apple_support from 2.10.1 to 2.13.0 for testing\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>\nCo-authored-by: Daniel Brauner <daniel.brauner@jetbrains.com>",
          "timestamp": "2026-12-14T13:43:37+01:00",
          "tree_id": "c135bb9a208126e1557d8ac37bbba6eabc29e783",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/8905d308ca6a625a5d2e042ae6f7ce6c1213ed52"
        },
        "date": 1797253159262,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 120.46511627906978,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 74.92877492877493,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.0165146383688,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 62.28070175438597,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.719626168224295,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 21.468926553672315,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.38563315507748,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 26.31578947368421,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.35294117647059,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.162162162162163,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.11263795811638,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": -7.216494845360824,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 12.941176470588237,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.121621621621621,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.215387231981383,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 4.444444444444445,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.93240901213173,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 89.74358974358975,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.19292894497316,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.8,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.33566433566433,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.28550932568149,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.297355928194314,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 30.05893909626719,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.67295597484277,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.92308285933834,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 28.125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.87279843444227,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.343799058084773,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.12475447596349,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 15.454545454545453,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9858a3552f9c87ff87f013899bf116e7cec82e41",
          "message": "Bump rules_pkg from 1.3.0 to 1.4.0 (#333)\n\nBumps [rules_pkg](https://github.com/bazelbuild/rules_pkg) from 1.3.0 to 1.4.0.\n- [Release notes](https://github.com/bazelbuild/rules_pkg/releases)\n- [Changelog](https://github.com/bazelbuild/rules_pkg/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/bazelbuild/rules_pkg/compare/1.3...1.4.0)\n\n---\nupdated-dependencies:\n- dependency-name: rules_pkg\n  dependency-version: 1.4.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-15T09:34:34+01:00",
          "tree_id": "3a2cd698194250edbcf5432fc662d5c7595a536a",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/9858a3552f9c87ff87f013899bf116e7cec82e41"
        },
        "date": 1797324815218,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 120,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.11864406779661,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 119.90733861882165,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 94.54545454545455,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.53488372093023,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 21.75141242937853,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.43806748337041,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 37.38317757009346,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.52941176470588,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.131313131313133,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.412541685190543,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 12.352941176470589,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.45945945945946,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 13.132447352060186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 109.66608084358525,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 95.51374819102749,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 110.16044735109473,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 101.21457489878543,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 37.82383419689119,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.33618233618233,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 37.92004363283121,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 32.677165354330704,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.354207436399214,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 26.802507836990596,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.892981314895906,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 24.782608695652176,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.901960784313726,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.186813186813188,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.834019085842186,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.13215859030837,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c063573729595e171804b6f064debd043666770",
          "message": "Fix resource paths in the sdk jar when used as a dependency (#328)\n\njava_resource_jar named its entries after artifact_location's relative\npath, which keeps the external/<repo>/ prefix for generated files of an\nexternal repository. When the sdk is consumed as a module, archive_ide.zip\nis such a file and ended up at external/intellij_aspect_sdk+/archive_ide.zip\nin the jar, so deployAspectZip could not find the bundled aspect.\n\nUse the path relative to the file's repository root instead and test it\nwith a generated file from an external repository.",
          "timestamp": "2026-12-15T09:36:02+01:00",
          "tree_id": "e58237d3d81e33ad37857f14e6a2df3026c693d3",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/6c063573729595e171804b6f064debd043666770"
        },
        "date": 1797325898121,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 120,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.33711048158641,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 119.97400428726979,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 92.98245614035088,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.53488372093023,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 21.75141242937853,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.43806748337041,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 37.38317757009346,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.201198923763908,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.135135135135135,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.299814946538536,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 15.476190476190476,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 109.28196147110332,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.94244604316548,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 109.81313149227019,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 37.82383419689119,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 32.33618233618233,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 37.92004363283121,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 32.677165354330704,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.411764705882355,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.629513343799054,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.756826975875967,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 21.73913043478261,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.901960784313726,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.186813186813188,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.834019085842186,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 10.13215859030837,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "135b7a9262d4ba198a0367c85543d5d137303a2a",
          "message": "Bump rules_kotlin from 2.4.21 to 2.5.0 (#329)\n\n* Bump rules_kotlin from 2.4.21 to 2.5.0\n\nBumps [rules_kotlin](https://github.com/bazel-contrib/rules_kotlin) from 2.4.21 to 2.5.0.\n- [Release notes](https://github.com/bazel-contrib/rules_kotlin/releases)\n- [Changelog](https://github.com/bazel-contrib/rules_kotlin/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/bazel-contrib/rules_kotlin/compare/v2.4.21...v2.5.0)\n\n---\nupdated-dependencies:\n- dependency-name: rules_kotlin\n  dependency-version: 2.5.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump rules_kotlin from 2.4.21 to 2.5.0 for testing\n\n* bump BCR dependency\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-12-15T10:56:28+01:00",
          "tree_id": "fc3f042c92b52f9563324609e286eb06b4590085",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/135b7a9262d4ba198a0367c85543d5d137303a2a"
        },
        "date": 1797329638063,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 120.46511627906978,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.62039660056658,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.35093645469182,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 123.71134020618557,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 38.604651162790695,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 20.72829131652661,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.255147314271916,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.61538461538461,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.54237288135593,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.13452259623736,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.034566743744293,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.62564991334489,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.07448412514272,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.8,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 40.070298769771526,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.71757925072046,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 40.12664876967039,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 43.44262295081967,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.354207436399214,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.001569858712713,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.777692963733607,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 22.026431718061673,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.677103718199607,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.186813186813188,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.025986905714115,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 7.391304347826087,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "120a629e326cea0da6c65de41a8440912ff6da83",
          "message": "Bump protobuf from 36.2 to 37.0 (#332)\n\n* Bump protobuf from 36.2 to 37.0\n\nBumps [protobuf](https://github.com/protocolbuffers/protobuf) from 36.2 to 37.0.\n- [Release notes](https://github.com/protocolbuffers/protobuf/releases)\n- [Commits](https://github.com/protocolbuffers/protobuf/compare/v36.2...v37.0)\n\n---\nupdated-dependencies:\n- dependency-name: protobuf\n  dependency-version: '37.0'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump protobuf from 36.2 to 37.0 for testing\n\n* bump BCR dependency\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-12-15T11:27:22+01:00",
          "tree_id": "85676fc687e8efd44fbb3388270c968c8817170e",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/120a629e326cea0da6c65de41a8440912ff6da83"
        },
        "date": 1797331518025,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 121.3953488372093,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 74.7159090909091,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.55322722639194,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 84.61538461538461,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 38.604651162790695,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.443181818181817,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.644788772781055,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 23.076923076923077,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.457912457912458,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.370925069152413,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 25,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.609467455621301,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.523809523809524,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 13.392696939791682,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 109.28196147110332,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 94.94949494949495,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 109.24076052234402,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 92,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.09249563699825,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.047210300429185,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.03678796729262,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.607843137254903,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.89968652037618,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.96401386538886,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25.11013215859031,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.901960784313726,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.186813186813188,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.085310073118267,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 8.928571428571429,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "60b1010b17103217f4294ad3ba6e67f6acb40405",
          "message": "Bump buildifier_prebuilt from 10.2.0 to 10.3.0 (#334)\n\n* Bump buildifier_prebuilt from 10.2.0 to 10.3.0\n\nBumps [buildifier_prebuilt](https://github.com/keith/buildifier-prebuilt) from 10.2.0 to 10.3.0.\n- [Release notes](https://github.com/keith/buildifier-prebuilt/releases)\n- [Commits](https://github.com/keith/buildifier-prebuilt/compare/10.2.0...10.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: buildifier_prebuilt\n  dependency-version: 10.3.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* Reformat with new buildifier version\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-15T13:47:27+01:00",
          "tree_id": "4a3b0212f0906d5a8dd900c2f8d6415ed9ef06f1",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/60b1010b17103217f4294ad3ba6e67f6acb40405"
        },
        "date": 1797339935973,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 121.49532710280373,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.90368271954674,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.52420608873229,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 102.803738317757,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 38.604651162790695,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.096317280453256,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.68473388862341,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 27.27272727272727,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.35294117647059,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.925170068027212,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.457221465338506,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.11111111111111,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.764309764309765,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.213641250843539,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 6.382978723404255,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 109.47368421052633,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 94.8051948051948,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 109.67614475255776,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 88,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.09249563699825,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.669064748201436,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.05073236274043,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.6,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.74559686888454,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.629513343799054,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.69645254737735,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 30.454545454545457,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.6484375,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 12.225705329153605,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.555437300799792,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 8.81057268722467,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0459e27b688dc4d7661d3d7059d376ec195d2786",
          "message": "For tests, also record the shard count (#327)\n\n* TestInfo: also record the shard count\n\n* Add basic test that shard count is reported correctly",
          "timestamp": "2026-12-15T14:01:45+01:00",
          "tree_id": "e3a04f96fc616423a7af024f8619c1e9dcd13adf",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/0459e27b688dc4d7661d3d7059d376ec195d2786"
        },
        "date": 1797341031265,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 120.46511627906978,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 76.27118644067797,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.30085395543408,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 93.45794392523365,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.06976744186046,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.379603399433428,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.62914179797391,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 27.27272727272727,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.837837837837837,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.595618503671613,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 6.382978723404255,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.609467455621301,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.008781097204823,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 109.45709281961472,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.507204610951,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 109.96832590585252,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 96.8503937007874,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.754816112084065,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.81294964028777,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.5411162476536,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 35.22267206477733,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.80392156862745,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.78649921507064,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.985547180835376,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.431718061674008,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 15.098039215686274,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.428120063191153,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.179616212020248,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8262627100281d4df49b4a9e64111b216357f024",
          "message": "Update test matrix (#335)\n\n* Kotlin SimpleTest: adopt assertions to later rule sets\n\n* Extend and trim test matrix for kotlin\n\nEnsure that the fundamental Kotlin test is run with all version,\nincluding the latest. Otherwise, reduce the number of fixtures we run\nwith more than the latest version of the rules.\n\n* Simple protobuf test: include latest version in the test matrix\n\nWhile there, also test with the latest version of rules_java, instead\nof a fixed one.\n\n* Trimm the number of different versions of rules_java in our tests",
          "timestamp": "2026-12-16T11:50:18+01:00",
          "tree_id": "97a8eebb23effd90dbb70034fcf6d8c7f8246fd6",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/8262627100281d4df49b4a9e64111b216357f024"
        },
        "date": 1797419153358,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 120.46511627906978,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 76.42045454545455,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 119.70962652920048,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 88.18181818181819,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 38.604651162790695,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.379603399433428,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.83728827478957,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.57943925233645,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.35294117647059,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.837837837837837,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 23.930316398206212,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.285336093993573,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 18.88888888888889,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 109.66608084358525,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 94.10071942446044,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 109.68412230392077,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 107.08333333333333,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.754816112084065,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.81294964028777,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.78984637816521,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 39.34426229508197,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.549902152641877,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 28.100470957613815,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 31.11780746617524,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 23.348017621145374,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.901960784313726,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.500784929356357,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.075452792013863,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 16.818181818181817,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "evgeny.pasynkov@jetbrains.com",
            "name": "Evgenii Pasynkov",
            "username": "pasynkov-jb"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1c867f15cc443c3b567d2f756bdef469b609b807",
          "message": "BAZEL-3949 Do not report the srcs of a filegroup as sources (#336)\n\n* BAZEL-3949 Do not report the srcs of a filegroup as sources\n\nA filegroup bundles the targets in its srcs attribute. Those are inputs, not source files of the filegroup. The aspect reported them in the srcs field of the target, and added the generated ones to intellij-build. Both also ignored output_group.\n\nIn IntelliJ, a filegroup with output_group = \"ide_config\" selects one config file of a distribution. Its record listed the full distribution directory. The IDE then hard-linked about 4,000 files of it, and \"Build and Resync\" built the full distribution.\n\nsource_targets() now gives no targets for a filegroup, and both code paths use it. The rule kinds are in a list, so another rule with input srcs can join it. The filegroup record keeps all other fields.",
          "timestamp": "2026-12-16T14:18:58+01:00",
          "tree_id": "cfef308fa21f11f4da281bd6f0eaecbd9c313e11",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/1c867f15cc443c3b567d2f756bdef469b609b807"
        },
        "date": 1797428299539,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 121.49532710280373,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.05382436260622,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.42591644243042,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 39.25233644859813,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.727272727272727,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.79533702424674,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.57943925233645,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.794612794612794,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 23.93691739887868,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.204081632653061,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.82824380745697,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 7.777777777777778,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.70577933450087,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.37175792507205,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.20421319225515,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 98.8,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.51048951048951,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.861671469740635,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.41426486293821,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 35.22267206477733,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.549902152641877,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.472527472527474,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.724224932917444,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.677103718199607,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.145539906103288,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.052297451743957,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 6.086956521739131,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniel.brauner@jetbrains.com",
            "name": "Daniel Brauner",
            "username": "LeFrosch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "674cc7b1e69b4e131d7b31e9011997194b9e4ee4",
          "message": "Add test info module to the debug aspect (#337)",
          "timestamp": "2026-12-16T15:42:19+01:00",
          "tree_id": "3613c9a662ad8aed883aae53270977daa9aa7ae3",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/674cc7b1e69b4e131d7b31e9011997194b9e4ee4"
        },
        "date": 1797433374482,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 120.46511627906978,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.11864406779661,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.10401339465476,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 110.00000000000001,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 38.604651162790695,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 21.468926553672315,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 37.38406606177899,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 40,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.162162162162163,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.460142713272084,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.45945945945946,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.08472792000083,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 7.142857142857142,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.31707317073172,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.24712643678161,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.74554220893957,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 96.06299212598425,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.57968476357268,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.62068965517241,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.54836218746348,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 37.6,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.607843137254903,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.67295597484277,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.65436217388419,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 21.73913043478261,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.87279843444227,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 14.06003159557662,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.141230602907916,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.607142857142858,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "klaus.aehlig@jetbrains.com",
            "name": "Klaus Aehlig",
            "username": "aehlig"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1052ed2dcf3c99fb1c2497719620126b8ed851f8",
          "message": "Filegroup handling: non-executable and dependencies (#338)\n\n* cleanup: inline the special casing of filegroup\n\n... and also rename the function to have a slightly more telling name.\nThis is a follow-up of the review of #336.\n\n* For filegroup report \"srcs\" and \"data\" as dependencies\n\nAs a filegroup fowards files, also the \"srcs\" attribute describes dependencies,\nnot sources. This is in line with the description in the source code,\nhttps://github.com/bazelbuild/bazel/blob/d104e2e0543f5625d3b15668e9539d5d4740c883/src/main/java/com/google/devtools/build/lib/rules/filegroup/Filegroup.java#L67\n\nAs filegroup targets are very special and deeply integrated into\nbazel, we should report them in any case, also to allow dependencies\nproperly tracked.\n\n* filegroup: mark as non-runable\n\n... even though this rule is special in that in can have an executable\nwhile still not being runable. Work around this by special-casing this\nvery special rule kind.\n\n* Extend test case for filegroup to contain sources through filegroup\n\nExtend //testing/tests/general:filegroup to also demonstrate that\nsources files of a target are materialized, even if passed through\na filegroup.\n\n* FilegroupTest: assert dependencies and non-executablity\n\nFor file groups of different sizes (all containing only generated\nartifacts), verify that\n - they are not executable, and\n - sources are reported correctly as exported compile-time dependencies.",
          "timestamp": "2026-12-16T17:25:50+01:00",
          "tree_id": "c671c732bdba67f5e9b759a94ab28eab93899037",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/1052ed2dcf3c99fb1c2497719620126b8ed851f8"
        },
        "date": 1797439434003,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 121.3953488372093,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 76.96629213483146,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.7220277603546,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 102.803738317757,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 41.1214953271028,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.598870056497177,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 39.12415608890697,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.61538461538461,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.585034013605442,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.980529615246304,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 15.555555555555555,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.491525423728813,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.279487212997005,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 11.494252873563218,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 108.43585237258348,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.9306358381503,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.85814779612679,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.78260869565218,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.62068965517241,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.77578781268176,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 33.6,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.354207436399214,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.629513343799054,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.719085991213518,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 28.125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.87279843444227,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 14.06003159557662,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.202947260192854,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cc8d9683e627080525227ca19dcf0408b0844b34",
          "message": "Bump rules_cc from 0.2.29 to 0.2.30 (#330)\n\n* Bump rules_cc from 0.2.29 to 0.2.30\n\nBumps [rules_cc](https://github.com/bazelbuild/rules_cc) from 0.2.29 to 0.2.30.\n- [Release notes](https://github.com/bazelbuild/rules_cc/releases)\n- [Commits](https://github.com/bazelbuild/rules_cc/compare/0.2.29...0.2.30)\n\n---\nupdated-dependencies:\n- dependency-name: rules_cc\n  dependency-version: 0.2.30\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump rules_cc from 0.2.29 to 0.2.30 for testing\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-12-17T15:28:02+01:00",
          "tree_id": "09ef70880f5ea739fccf1e730e70afde20352d5e",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/cc8d9683e627080525227ca19dcf0408b0844b34"
        },
        "date": 1797518731314,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 120.93023255813952,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.1830985915493,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 121.11351651806257,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 82.90598290598291,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 40.46511627906977,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.253521126760564,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 39.312577278824286,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 30.8411214953271,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.35294117647059,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 16.4983164983165,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.02161243411162,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.513206915699906,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 3.1914893617021276,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 109.1549295774648,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 91.4616497829233,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 109.30382431639862,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 89.34426229508196,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.78260869565218,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.190271816881264,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.8035869090489,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 32.677165354330704,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.549902152641877,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.27272727272727,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.567175544043252,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 29.464285714285715,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 15.098039215686274,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 14.06003159557662,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.161616600196659,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.732142857142858,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "274481315+jetbrains-air[bot]@users.noreply.github.com",
            "name": "jetbrains-air[bot]",
            "username": "jetbrains-air[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fcee048161edca9ad55aeecc01c15fce5e00b43f",
          "message": "Bump maven dependencies (#340)\n\nbump dependencies\n\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-12-21T10:06:45+01:00",
          "tree_id": "ff95037a4324acc38f3313df608aa3a4df886485",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/fcee048161edca9ad55aeecc01c15fce5e00b43f"
        },
        "date": 1797845086441,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 121.96261682242991,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.90368271954674,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 121.34814643850478,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 102.803738317757,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 40.46511627906977,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.253521126760564,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 39.312577278824286,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 30.8411214953271,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.687259288234344,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 22.988505747126435,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.513206915699906,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 3.1914893617021276,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.42361111111111,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.55014326647564,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 106.90173580165067,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 93.92712550607287,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.78260869565218,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.190271816881264,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.8035869090489,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 32.677165354330704,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.354207436399214,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.429467084639498,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.71253533107389,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 28.125,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 15.098039215686274,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 14.06003159557662,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.161616600196659,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.732142857142858,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "274481315+jetbrains-air[bot]@users.noreply.github.com",
            "name": "jetbrains-air[bot]",
            "username": "jetbrains-air[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c80b97c319742613838795014a4c30975e88f6de",
          "message": "Bump test Bazel versions (#339)\n\nbump test Bazel versions\n\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-12-21T10:08:10+01:00",
          "tree_id": "350a1b832a2965123b2721fb8393ec566f48cc58",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/c80b97c319742613838795014a4c30975e88f6de"
        },
        "date": 1797846095026,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 121.3953488372093,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.62039660056658,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.63279385351542,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 40.46511627906977,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.253521126760564,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 39.312577278824286,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 30.8411214953271,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.175675675675674,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.626272792164418,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 11.904761904761903,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.797297297297296,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.513206915699906,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 3.1914893617021276,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.15532286212914,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.81609195402298,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.6417144502773,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 100,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 38.78260869565218,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.190271816881264,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 38.8035869090489,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 32.677165354330704,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.411764705882355,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.429467084639498,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.798051914255698,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 26.08695652173913,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 15.098039215686274,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 14.06003159557662,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.161616600196659,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 14.732142857142858,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0ba18250df961f1fef5351776cac351eb34e4b74",
          "message": "Bump buildifier_prebuilt from 10.3.0 to 10.3.0.2 (#344)\n\nBumps [buildifier_prebuilt](https://github.com/keith/buildifier-prebuilt) from 10.3.0 to 10.3.0.2.\n- [Release notes](https://github.com/keith/buildifier-prebuilt/releases)\n- [Commits](https://github.com/keith/buildifier-prebuilt/compare/10.3.0...10.3.0.2)\n\n---\nupdated-dependencies:\n- dependency-name: buildifier_prebuilt\n  dependency-version: 10.3.0.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-22T10:20:09+01:00",
          "tree_id": "04bfa21449f9b10ee72ec9ee00c8780f502618a7",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/0ba18250df961f1fef5351776cac351eb34e4b74"
        },
        "date": 1797932218593,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 120.46511627906978,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.46478873239437,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 121.04713346743479,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 96.26168224299066,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 41.1214953271028,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 23.229461756373937,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 39.127403702467966,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 28.947368421052634,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.559322033898304,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 25.189250256022465,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 17.02127659574468,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.201183431952662,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.491525423728813,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.328688591562186,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 19.54022988505747,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 106.96864111498259,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 92.39598278335724,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.22612025140232,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 92.91338582677166,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.26701570680628,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.33333333333333,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.08739229832212,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 33.85826771653544,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.549902152641877,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.629513343799054,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.798418248808996,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 29.09090909090909,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 15.098039215686274,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.500784929356357,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.136200921214574,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "548292f4920e708d1e8f4b1d441c2d5c1366d3db",
          "message": "Bump rules_jvm_external from 7.2 to 7.3 (#342)\n\nBumps [rules_jvm_external](https://github.com/bazel-contrib/rules_jvm_external) from 7.2 to 7.3.\n- [Release notes](https://github.com/bazel-contrib/rules_jvm_external/releases)\n- [Commits](https://github.com/bazel-contrib/rules_jvm_external/compare/7.2...7.3)\n\n---\nupdated-dependencies:\n- dependency-name: rules_jvm_external\n  dependency-version: '7.3'\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-22T10:36:22+01:00",
          "tree_id": "e3e9c606fd68bb307170109ecb8dc2fc38dace07",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/548292f4920e708d1e8f4b1d441c2d5c1366d3db"
        },
        "date": 1797933282911,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 122.89719626168225,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 78.47025495750708,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 121.36987816003857,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 97.27272727272728,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 41.1214953271028,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 23.229461756373937,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 39.127403702467966,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 28.947368421052634,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 13.513513513513514,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 25.162826301925676,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 3.1914893617021276,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.508474576271185,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.498191900655113,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 14.942528735632186,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 108.0701754385965,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.10344827586206,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.35188829141053,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 102.45901639344261,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.26701570680628,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.33333333333333,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.08739229832212,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 33.85826771653544,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.549902152641877,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.429467084639498,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.56739389061346,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 23.47826086956522,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 15.098039215686274,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.500784929356357,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.136200921214574,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 13.392857142857142,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22fefc75b9aeb1e612cf8a1f271e1dac8f3dcd03",
          "message": "Bump rules_cc from 0.2.30 to 0.2.31 (#346)\n\n* Bump rules_cc from 0.2.30 to 0.2.31\n\nBumps [rules_cc](https://github.com/bazelbuild/rules_cc) from 0.2.30 to 0.2.31.\n- [Release notes](https://github.com/bazelbuild/rules_cc/releases)\n- [Commits](https://github.com/bazelbuild/rules_cc/compare/0.2.30...0.2.31)\n\n---\nupdated-dependencies:\n- dependency-name: rules_cc\n  dependency-version: 0.2.31\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump rules_cc from 0.2.30 to 0.2.31 for testing\n\n* bump BCR dependency\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-12-22T12:14:49+01:00",
          "tree_id": "45afb5551ed438c66fddc7458cdbd6d727ae7e01",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/22fefc75b9aeb1e612cf8a1f271e1dac8f3dcd03"
        },
        "date": 1797939101302,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 121.3953488372093,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 77.90368271954674,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.84507885448453,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 108.65384615384615,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 40.46511627906977,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 23.229461756373937,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 38.93261039666031,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 30.8411214953271,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 23.668639053254438,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.837837837837837,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.46322886647562,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": 23.809523809523807,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 14.880952380952381,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 10.580204778156997,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 15.35261203287453,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 30,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 108.05604203152363,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 93.51585014409221,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 108.4865454238141,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 100.81967213114753,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.33566433566433,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.81294964028777,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.48798817635662,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 34.8,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 29.607843137254903,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.78649921507064,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.82561617350873,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 25,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.677103718199607,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 13.364779874213836,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 14.951217759527943,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.607142857142858,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc81ae5a8360bb936a51ff7a5cf13190c4b7c36d",
          "message": "Bump protobuf from 37.0 to 37.1 (#343)\n\n* Bump protobuf from 37.0 to 37.1\n\nBumps [protobuf](https://github.com/protocolbuffers/protobuf) from 37.0 to 37.1.\n- [Release notes](https://github.com/protocolbuffers/protobuf/releases)\n- [Commits](https://github.com/protocolbuffers/protobuf/compare/v37.0...v37.1)\n\n---\nupdated-dependencies:\n- dependency-name: protobuf\n  dependency-version: '37.1'\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* bump protobuf from 37.0 to 37.1 for testing\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Air <noreply@air.dev>",
          "timestamp": "2026-12-22T13:20:16+01:00",
          "tree_id": "9df23791b1d6243e195f2f80c7b84970ce81f0b5",
          "url": "https://github.com/JetBrains/intellij-aspect/commit/fc81ae5a8360bb936a51ff7a5cf13190c4b7c36d"
        },
        "date": 1797942916532,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bazel-nosync:used-heap-size-after-gc",
            "value": 121.3953488372093,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:peak-heap-size",
            "value": 78.69318181818183,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_used",
            "value": 120.99074709617481,
            "unit": "%"
          },
          {
            "name": "bazel-nosync:analysis_heap_committed",
            "value": 97.27272727272728,
            "unit": "%"
          },
          {
            "name": "bazel-plain:used-heap-size-after-gc",
            "value": 40.46511627906977,
            "unit": "%"
          },
          {
            "name": "bazel-plain:peak-heap-size",
            "value": 22.946175637393768,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_used",
            "value": 39.02705412890521,
            "unit": "%"
          },
          {
            "name": "bazel-plain:analysis_heap_committed",
            "value": 34.57943925233645,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:used-heap-size-after-gc",
            "value": 22.941176470588236,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:peak-heap-size",
            "value": 12.88135593220339,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_used",
            "value": 24.46483860252192,
            "unit": "%"
          },
          {
            "name": "bbremote-nosync:analysis_heap_committed",
            "value": -3.0927835051546393,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:used-heap-size-after-gc",
            "value": 13.529411764705882,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:peak-heap-size",
            "value": 9.090909090909092,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_used",
            "value": 14.362347793978314,
            "unit": "%"
          },
          {
            "name": "bbremote-plain:analysis_heap_committed",
            "value": 18.88888888888889,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:used-heap-size-after-gc",
            "value": 107.15532286212914,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:peak-heap-size",
            "value": 89.68481375358166,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_used",
            "value": 107.26079841518377,
            "unit": "%"
          },
          {
            "name": "intellij-nosync:analysis_heap_committed",
            "value": 96,
            "unit": "%"
          },
          {
            "name": "intellij-plain:used-heap-size-after-gc",
            "value": 39.09249563699825,
            "unit": "%"
          },
          {
            "name": "intellij-plain:peak-heap-size",
            "value": 33.62068965517241,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_used",
            "value": 39.11469201753889,
            "unit": "%"
          },
          {
            "name": "intellij-plain:analysis_heap_committed",
            "value": 36.43724696356275,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:used-heap-size-after-gc",
            "value": 28.962818003913892,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:peak-heap-size",
            "value": 27.94348508634223,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_used",
            "value": 30.935647749381662,
            "unit": "%"
          },
          {
            "name": "pigweed-nosync:analysis_heap_committed",
            "value": 27.27272727272727,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:used-heap-size-after-gc",
            "value": 14.677103718199607,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:peak-heap-size",
            "value": 14.39873417721519,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_used",
            "value": 15.239340380232777,
            "unit": "%"
          },
          {
            "name": "pigweed-plain:analysis_heap_committed",
            "value": 11.894273127753303,
            "unit": "%"
          }
        ]
      }
    ]
  }
}