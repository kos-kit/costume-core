#!/usr/bin/env npm exec tsx --

import { run, subcommands } from "cmd-ts";
import { transformCommand } from "./commands/transformCommand";

run(
  subcommands({
    cmds: {
      transform: transformCommand,
    },
    name: "cli",
  }),
  process.argv.slice(2),
);
