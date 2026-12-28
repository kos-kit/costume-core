import { parse as parseDate } from "date-fns";
import { z } from "zod";

export const dateTimeSchema = z
  .string()
  .transform((s) =>
    // 12/21/2026, 2:53 PM
    parseDate(s.replace(/\u202f/g, " "), "M/d/yyyy, h:mm a", new Date()),
  )
  .pipe(z.date());
