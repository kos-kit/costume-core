/** biome-ignore-all lint/complexity/useLiteralKeys: not for NODE_ENV */
import type { Logger } from "@rdfx/logger";
import { pino } from "pino";
import "pino-pretty";

export const logger: Logger = pino({
  level:
    process.env["NODE_ENV"] === "development" ||
    process.env["NODE_ENV"] === "test"
      ? "debug"
      : "info",
  transport: {
    target: "pino-pretty",
    options: {
      destination: 2,
      colorize: true,
    },
  },
});
