import { Logger } from "./types";

let LOGGER: Logger | null = null;
let PUBLIC_LOGGER: Logger | null = null;

export { type LogFn } from "pino";

function createConsoleLogger(): Logger {
  const noop = () => {};
  const log = {
    level: "info",
    fatal: console.error.bind(console),
    error: console.error.bind(console),
    warn: console.warn.bind(console),
    info: console.info.bind(console),
    debug: noop,
    trace: noop,
    silent: noop,
    child: () => log,
  };
  return log as unknown as Logger;
}

export function publicLogger(): Logger {
  if (!PUBLIC_LOGGER) PUBLIC_LOGGER = createConsoleLogger();
  return PUBLIC_LOGGER;
}

export default function logger(): Logger {
  if (!LOGGER) LOGGER = createConsoleLogger();
  return LOGGER;
}
