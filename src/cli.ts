#!/usr/bin/env npm exec tsx --

import { command, option, run, string, subcommands } from "cmd-ts";
import { extractTermsCsv } from "./extractTermsCsv.js";
import { extractVariantTermsCsv } from "./extractVariantTermsCsv.js";
import { load } from "./load.js";
import { transform } from "./transform.js";

run(
  subcommands({
    cmds: {
      transform: command({
        name: "etl",
        args: {
          termsCsvFilePath: option({
            description: "path to a Costume Core terms .csv file",
            long: "terms-csv-file-path",
            type: string,
          }),
          variantTermsCsvFilePath: option({
            description: "path to a Costume Core variant terms .csv file",
            long: "variant-terms-csv-file-path",
            type: string,
          }),
        },
        handler: async ({ termsCsvFilePath, variantTermsCsvFilePath }) => {
          const termsCsvRows = await extractTermsCsv(termsCsvFilePath);
          const variantTermsCsvRows = await extractVariantTermsCsv(
            variantTermsCsvFilePath,
          );
          load(transform({ termsCsvRows, variantTermsCsvRows }));
        },
      }),
    },
    name: "cli",
  }),
  process.argv.slice(2),
);
