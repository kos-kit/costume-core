import { z } from "zod";
import { dateTimeSchema } from "./dateTimeSchema.js";
import { multiValueCellSchema } from "./multiValueCellSchema.js";

export type TermsCsvRow = z.infer<typeof TermsCsvRow.schema>;

export namespace TermsCsvRow {
  export const schema = z.object({
    AATID: z.string().optional(),
    // Ignore calculated AAT_URI -- it's just the AATID appended to http://vocab.getty.edu/aat/
    // Ignore CC_URI -- calculated by appending the id to https://w3id.org/costumeCore/ontology/
    description_rights_author: z.string(),
    description_rights_license: z.url(),
    description_rights_license_label: z.string(),
    description_rights_source_name: z.string(),
    description_rights_source_url: z.url(),
    description_rights_statement: z.url(),
    description_rights_statement_label: z.string(),
    description_text_en: z.string(),
    display_name_en: z.string(),
    DRXID: z.string().optional(),
    EFTID: z.number().optional(),
    feature_sets: multiValueCellSchema(","),
    features: multiValueCellSchema(","),
    // ICOMID is not populated
    id: z.string(),
    image: z.string().optional(),
    image_filename: z.string().optional(),
    // Ignore image_full_size_rel_path -- calculated from image_filename
    // Ignore image_thumbnail_rel_path -- calculated from image_filename
    image_rights_author: z.string().optional(),
    image_rights_license: z.url().optional(),
    image_rights_source_name: z.string().optional(),
    image_rights_source_url: z.url().optional(),
    image_rights_statement: z.url().optional(),
    // Ignore image_status, unpopulated
    modified_date: dateTimeSchema,
    notes: z.string().optional(),
    // Ignore pointer_terms
    references: multiValueCellSchema("\n"),
    status: z.enum(["accepted", "hold", "new", "toUpload", "uploaded"]),
    URI: z.url(),
    // Igonre variant_terms in favor of the variant terms CSV file
    WikidataID: z.string().optional(),
    // Ignore calculated Wikidata_URI -- it's just the WikidataID appended to http://www.wikidata.org/entity/
  });
}
