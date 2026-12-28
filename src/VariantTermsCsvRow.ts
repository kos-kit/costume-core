import { parse as parseDate } from "date-fns";
import { z } from "zod";
import { dateTimeSchema } from "./dateTimeSchema.js";
import { multiValueCellSchema } from "./multiValueCellSchema.js";

export type VariantTermsCsvRow = z.infer<typeof VariantTermsCsvRow.schema>;

export namespace VariantTermsCsvRow {
  export const schema = z.object({
    AATID: z.string(),
    feature_values_display_name_en: z.string(),
    feature_values_id: z.string(),
    features: multiValueCellSchema(","),
    qualifier: z.string().optional(),
    record_created_on: dateTimeSchema,
    record_modified_on: dateTimeSchema,
    references: multiValueCellSchema("\n"),
    term: z.string(),
    unqualified_term: z.string(),
    "xml-lang": z.string(),
  });
}
