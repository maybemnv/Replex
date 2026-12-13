import { realpath } from "node:fs/promises";
import { resolve } from "node:path";

export async function resolvePlatformPath(path: string): Promise<string> {
  const absolute = resolve(path);
  const alias = process.platform === "darwin" ? absolute.match(/^\/(?:var|tmp|etc)(?=\/|$)/)?.[0] : undefined;
  if (alias && await realpath(alias) === `/private${alias}`) return `/private${absolute}`;
  return absolute;
}
