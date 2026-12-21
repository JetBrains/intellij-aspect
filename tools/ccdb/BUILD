load("//private/rules:aspect_lib.bzl", "aspect_lib")

# the rule runs expand.sh, which is referenced from the packages of its users
exports_files(["expand.sh"])

aspect_lib(
    name = "ccdb",
    files = [
        "defs.bzl",
        "expand.sh",
    ],
    visibility = ["//:__pkg__"],
    exports = ["expand.sh"],
)
