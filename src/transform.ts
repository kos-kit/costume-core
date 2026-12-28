import type { NamedNode } from "@rdfjs/types";
import builderFactory, { type $Object } from "@rdfx/builder";
import dataFactory from "@rdfx/data-factory";
import { coco } from "./coco.js";
import type { TermsCsvRow } from "./TermsCsvRow.js";
import type { VariantTermsCsvRow } from "./VariantTermsCsvRow.js";

const { skos } = builderFactory({ defaultNamespace: coco });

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

    yield skos.Concept(coco(termsCsvRow.id), {
      definitions: termsCsvRow.description_text_en
        ? [dataFactory.literal(termsCsvRow.description_text_en, "en")]
        : [],
      prefLabel: dataFactory.literal(termsCsvRow.display_name_en!, "en"),
      topConceptOf,
    });
  }
}
