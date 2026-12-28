import { createReadStream } from "node:fs";
import { pipeline } from "node:stream";
import { parse as parseCsv } from "csv-parse";
import { TermsCsvRow } from "./TermsCsvRow.js";

export async function extractTermsCsv(
  termsCsvFilePath: string,
): Promise<readonly TermsCsvRow[]> {
  const termsCsvRows: TermsCsvRow[] = [];
  for await (const { record, info } of pipeline(
    createReadStream(termsCsvFilePath),
    parseCsv({
      columns: true,
      skip_empty_lines: true,
      trim: true,
      bom: true,
      info: true,
    }),
    () => {}, // errors surface in the for-await loop
  )) {
    const parseResult = TermsCsvRow.schema.safeParse(record);
    if (!parseResult.success) {
      throw new Error(
        `terms CSV line ${info.lines}: ${parseResult.error.issues
          .map((i) => `${i.path.join(".")}: ${i.message} (input: ${i.input})`)
          .join("; ")}`,
      );
    }
    termsCsvRows.push(parseResult.data);
  }
  return termsCsvRows;
}
