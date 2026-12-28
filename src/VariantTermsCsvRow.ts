import { z } from "zod";
import { blankToUndefined } from "./blankToUndefined.js";
import { dateTimeSchema } from "./dateTimeSchema.js";
import { multiValueCellSchema } from "./multiValueCellSchema.js";

export type VariantTermsCsvRow = z.infer<typeof VariantTermsCsvRow.schema>;

export namespace VariantTermsCsvRow {
  export const schema = z.object({
    AATID: z.preprocess(blankToUndefined, z.string().optional()),
    feature_values_display_name_en: z.preprocess(blankToUndefined, z.string()),
    feature_values_id: z.preprocess(blankToUndefined, z.string()),
    features: multiValueCellSchema(","),
    qualifier: z.preprocess(blankToUndefined, z.string().optional()),
    record_created_on: dateTimeSchema,
    record_modified_on: dateTimeSchema,
    references: multiValueCellSchema("\n"),
    term: z.preprocess(blankToUndefined, z.string()),
    unqualified_term: z.preprocess(blankToUndefined, z.string().optional()),
    "xml-lang": z.preprocess(blankToUndefined, z.string()),
  });
}
