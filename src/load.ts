import { type $Object, type skos, toRdfResource } from "@rdfx/builder";
import { datasetFactory } from "@rdfx/collection";
import dataFactory from "@rdfx/data-factory";
import { PrefixMap } from "@rdfx/iri";
import { ResourceSet } from "@rdfx/resource";
import { serializeSync } from "@rdfx/serializer";
import * as namespaces from "@tpluscode/rdf-ns-builders";
import { coco } from "./coco.js";

export function load(models: Iterable<$Object>): void {
  const dataset = datasetFactory.dataset();
  const resourceSet = new ResourceSet({ dataFactory, dataset });

  for (const model of models) {
    toRdfResource(model, { resourceSet });
  }

  process.stdout.write(
    serializeSync([...dataset], {
      format: "text/turtle",
      prefixes: new PrefixMap(
        [
          ["aat", dataFactory.namedNode("http://vocab.getty.edu/aat/")],
          ["coco", coco("")],
          ["dcmitype", namespaces.dcmitype[""]],
          ["dcterms", namespaces.dcterms[""]],
          ["foaf", namespaces.foaf[""]],
          ["rdf", namespaces.rdf[""]],
          ["rdfs", namespaces.rdfs[""]],
          ["skos", namespaces.skos[""]],
          ["skosxl", namespaces.skosxl[""]],
          ["xsd", namespaces.xsd[""]],
          ["wd", dataFactory.namedNode("http://www.wikidata.org/entity/")],
        ],
        {
          factory: dataFactory,
        },
      ),
    }).unsafeCoerce(),
  );
}
