import type { Literal, NamedNode } from "@rdfjs/types";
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

  const variantTermsCsvRowsByFeatureValuesId = variantTermsCsvRows.reduce(
    (acc, variantTermsCsvRow) => {
      let variantTermsCsvRows = acc.get(variantTermsCsvRow.feature_values_id);
      if (!variantTermsCsvRows) {
        variantTermsCsvRows = [];
        acc.set(variantTermsCsvRow.feature_values_id, variantTermsCsvRows);
      }
      variantTermsCsvRows.push(variantTermsCsvRow);
      return acc;
    },
    new Map<string, VariantTermsCsvRow[]>(),
  );

  for (const termsCsvRow of termsCsvRows) {
    if (!termsCsvRow.display_name_en) {
      continue;
    }

    const altLabels: Literal[] = [];
    for (const variantTermsCsvRow of variantTermsCsvRowsByFeatureValuesId.get(
      termsCsvRow.id,
    ) ?? []) {
      altLabels.push(
        dataFactory.literal(
          variantTermsCsvRow.term,
          variantTermsCsvRow["xml-lang"],
        ),
      );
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

    const definitions: (Literal | ReturnType<typeof dcmitype.Text>)[] = [];
    if (termsCsvRow.description_text_en) {
      const descriptionTextLiteral = dataFactory.literal(
        termsCsvRow.description_text_en,
        "en",
      );
      definitions.push(descriptionTextLiteral);
      definitions.push(
        dcmitype.Text(undefined, {
          creator: termsCsvRow.description_rights_author
            ? dcterms.Agent(undefined, {
                name: termsCsvRow.description_rights_author,
              })
            : undefined,
          license: termsCsvRow.description_rights_license
            ? dcterms.LicenseDocument(
                dataFactory.namedNode(termsCsvRow.description_rights_license),
                {
                  label: termsCsvRow.description_rights_license_label,
                },
              )
            : undefined,
          rights: termsCsvRow.description_rights_statement
            ? dcterms.RightsStatement(
                dataFactory.namedNode(termsCsvRow.description_rights_statement),
                {
                  label: termsCsvRow.description_rights_statement_label,
                },
              )
            : undefined,
          source: termsCsvRow.description_rights_source_url
            ? dataFactory.namedNode(termsCsvRow.description_rights_source_url)
            : undefined,
          value: descriptionTextLiteral,
        }),
      );
    }

    const related: NamedNode[] = [];
    if (termsCsvRow.AATID) {
      related.push(
        dataFactory.namedNode(
          `http://vocab.getty.edu/aat/${termsCsvRow.AATID}`,
        ),
      );
    }
    if (termsCsvRow.WikidataID) {
      related.push(
        dataFactory.namedNode(`http://www.wikidata.org/entity/Q1335051`),
      );
    }

    yield skos.Concept(coco(termsCsvRow.id), {
      altLabels,
      definitions,
      editorialNotes: termsCsvRow.notes,
      modified: termsCsvRow.modified_date,
      prefLabel: termsCsvRow.display_name_en
        ? dataFactory.literal(termsCsvRow.display_name_en, "en")
        : undefined,
      related,
      topConceptOf,
    });
  }
}
