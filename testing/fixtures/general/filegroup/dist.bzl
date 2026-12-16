def _dist_impl(ctx):
    dist = ctx.actions.declare_directory(ctx.label.name + ".dist")
    ctx.actions.run_shell(
        outputs = [dist],
        command = "touch %s/app.jar" % dist.path,
    )

    config = ctx.actions.declare_file(ctx.label.name + ".config")
    ctx.actions.write(config, "distribution config")

    return [
        DefaultInfo(files = depset([dist, config])),
        OutputGroupInfo(config = depset([config])),
    ]

dist = rule(implementation = _dist_impl)

def _tool_impl(ctx):
    main = ctx.actions.declare_file(ctx.label.name + ".sh")
    ctx.actions.write(main, "#!/bin/sh\n", is_executable = True)
    return [DefaultInfo(files = depset([main]), executable = main)]

tool = rule(
    implementation = _tool_impl,
    attrs = {"srcs": attr.label_list(allow_files = True)},
    executable = True,
)
