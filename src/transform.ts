import type { NamedNode } from "@rdfjs/types";
import builderFactory, { type $Object } from "@rdfx/builder";
import dataFactory from "@rdfx/data-factory";
import { coco } from "./coco.js";
import type { TermsCsvRow } from "./TermsCsvRow.js";
import type { VariantTermsCsvRow } from "./VariantTermsCsvRow.js";

const { dcmitype, dcterms, skos } = builderFactory({ defaultNamespace: coco });

export function* transform({
  termsCsvRows,
  variantTermsCsvRows,
}: {
  termsCsvRows: readonly TermsCsvRow[];
  variantTermsCsvRows: readonly VariantTermsCsvRow[];
}): Iterable<$Object> {
  const featureConceptSchemeIdentifiers = new Map<string, NamedNode>();

  for (const termsCsvRow of termsCsvRows) {
    if (!termsCsvRow.display_name_en) {
      continue;
    }

    const topConceptOf: NamedNode[] = [];

    for (const feature of termsCsvRow.features ?? []) {
      let featureConceptSchemeIdentifier =
        featureConceptSchemeIdentifiers.get(feature);
      if (!featureConceptSchemeIdentifier) {
        featureConceptSchemeIdentifier = coco(
          `feature/${encodeURIComponent(feature)}`,
        );
        yield skos.ConceptScheme(featureConceptSchemeIdentifier, {
          prefLabel: feature,
        });
        featureConceptSchemeIdentifiers.set(
          feature,
          featureConceptSchemeIdentifier,
        );
      }
      topConceptOf.push(featureConceptSchemeIdentifier);
    }

    const definitions: (string | ReturnType<typeof dcmitype.Text>)[] = [];

    if (termsCsvRow.description_text_en) {
      definitions.push(termsCsvRow.description_text_en);
      definitions.push(
        dcmitype.Text(undefined, {
          license: termsCsvRow.description_rights_license
            ? dcterms.LicenseDocument(
                dataFactory.namedNode(termsCsvRow.description_rights_license),
                {
                  label: termsCsvRow.description_rights_license_label,
                },
              )
            : [],
          rights: termsCsvRow.description_rights_statement
            ? dcterms.RightsStatement(
                dataFactory.namedNode(termsCsvRow.description_rights_statement),
                {
                  label: termsCsvRow.description_rights_statement_label,
                },
              )
            : [],
          source: termsCsvRow.description_rights_source_url
            ? dataFactory.namedNode(termsCsvRow.description_rights_source_url)
            : [],
          value: termsCsvRow.description_text_en,
        }),
      );
    }

    yield skos.Concept(coco(termsCsvRow.id), {
      definitions,
      prefLabel: dataFactory.literal(termsCsvRow.display_name_en!, "en"),
      topConceptOf,
    });
  }
}
