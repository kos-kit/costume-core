import { z } from "zod";

export function multiValueCellSchema(delimiter: string) {
  return z.preprocess(
    (val) =>
      typeof val === "string"
        ? val
            .split(delimiter)
            .map((s) => s.trim())
            .filter(Boolean)
        : val,
    z.array(z.string()).optional(),
  );
}
