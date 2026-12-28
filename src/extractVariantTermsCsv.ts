import { createReadStream } from "node:fs";
import { pipeline } from "node:stream";
import { parse as parseCsv } from "csv-parse";
import { VariantTermsCsvRow } from "./VariantTermsCsvRow.js";

export async function extractVariantTermsCsv(
  VariantTermsCsvFilePath: string,
): Promise<readonly VariantTermsCsvRow[]> {
  const VariantTermsCsvRows: VariantTermsCsvRow[] = [];
  for await (const { record, info } of pipeline(
    createReadStream(VariantTermsCsvFilePath),
    parseCsv({
      columns: true,
      skip_empty_lines: true,
      trim: true,
      bom: true,
      info: true,
    }),
    () => {}, // errors surface in the for-await loop
  )) {
    const parseResult = VariantTermsCsvRow.schema.safeParse(record);
    if (!parseResult.success) {
      throw new Error(
        `variant terms CSV line ${info.lines}: ${parseResult.error.issues
          .map((i) => `${i.path.join(".")}: ${i.message}`)
          .join("; ")}`,
      );
    }
    VariantTermsCsvRows.push(parseResult.data);
  }
  return VariantTermsCsvRows;
}
