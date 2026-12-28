import { z } from "zod";
import { blankToUndefined } from "./blankToUndefined.js";
import { dateTimeSchema } from "./dateTimeSchema.js";
import { multiValueCellSchema } from "./multiValueCellSchema.js";

export type TermsCsvRow = z.infer<typeof TermsCsvRow.schema>;

export namespace TermsCsvRow {
  const optionalUrlSchema = z.preprocess((v) => {
    if (typeof v === "string") {
      const trimmedV = v.trim();
      if (trimmedV.length === 0) {
        return undefined;
      }
      return trimmedV;
    }
    return v;
  }, z.url().optional());

  export const schema = z.object({
    AATID: z.preprocess(blankToUndefined, z.string().optional()),
    // Ignore calculated AAT_URI -- it's just the AATID appended to http://vocab.getty.edu/aat/
    // Ignore CC_URI -- calculated by appending the id to https://w3id.org/costumeCore/ontology/
    description_rights_author: z.preprocess(
      blankToUndefined,
      z.string().optional(),
    ),
    description_rights_license: optionalUrlSchema,
    description_rights_license_label: z.preprocess(
      blankToUndefined,
      z.string().optional(),
    ),
    description_rights_source_name: z.preprocess(
      blankToUndefined,
      z.string().optional(),
    ),
    description_rights_source_url: optionalUrlSchema,
    description_rights_statement: optionalUrlSchema,
    description_rights_statement_label: z.preprocess(
      blankToUndefined,
      z.string().optional(),
    ),
    description_text_en: z.preprocess(blankToUndefined, z.string().optional()),
    display_name_en: z.preprocess(blankToUndefined, z.string().optional()),
    DRXID: z.preprocess(blankToUndefined, z.string().optional()),
    EFTID: z.preprocess(blankToUndefined, z.string().optional()),
    feature_sets: multiValueCellSchema(","),
    features: multiValueCellSchema(","),
    // ICOMID is not populated
    id: z.preprocess(blankToUndefined, z.string()),
    image: z.preprocess(blankToUndefined, z.string().optional()),
    image_filename: z.preprocess(blankToUndefined, z.string().optional()),
    // Ignore image_full_size_rel_path -- calculated from image_filename
    // Ignore image_thumbnail_rel_path -- calculated from image_filename
    image_rights_author: z.preprocess(blankToUndefined, z.string().optional()),
    image_rights_license: optionalUrlSchema,
    image_rights_source_name: z.preprocess(
      blankToUndefined,
      z.string().optional(),
    ),
    image_rights_source_url: optionalUrlSchema,
    image_rights_statement: optionalUrlSchema,
    // Ignore image_status, unpopulated
    modified_date: dateTimeSchema,
    notes: z.preprocess(blankToUndefined, z.string().optional()),
    // Ignore pointer_terms
    references: multiValueCellSchema("\n"),
    status: z.preprocess(blankToUndefined, z.string().optional()),
    // URI: optionalUrlSchema,
    // Igonre variant_terms in favor of the variant terms CSV file
    WikidataID: z.preprocess(blankToUndefined, z.string().optional()),
    // Ignore calculated Wikidata_URI -- it's just the WikidataID appended to http://www.wikidata.org/entity/
  });
}
