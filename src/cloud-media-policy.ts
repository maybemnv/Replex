import { execFile } from "node:child_process";
import { access, realpath } from "node:fs/promises";
import { constants } from "node:fs";
import { delimiter, dirname, isAbsolute, join } from "node:path";
import { promisify } from "node:util";

const execute = promisify(execFile);

export interface MediaProcessSandbox {
  profile: string;
}

export async function resolveCloudMediaExecutable(command: string): Promise<string> {
  for (const candidate of isAbsolute(command) || command.includes("/") ? [command] : (process.env.PATH ?? "").split(delimiter).filter(Boolean).map((directory) => join(directory, command))) {
    try {
      await access(candidate, constants.X_OK);
      return await realpath(candidate);
    } catch {}
  }
  throw new Error("cloud media sandbox requires an accessible native executable");
}

export async function createCloudMediaSandbox(root: string, executables: readonly string[], readableFiles: readonly string[] = []): Promise<MediaProcessSandbox> {
  if (process.platform !== "darwin") throw new Error("cloud media execution requires a supported OS sandbox; only macOS is implemented");
  const binaries = await Promise.all(executables.map((path) => realpath(path)));
  const files = new Set([...binaries, ...await Promise.all(readableFiles.map((path) => realpath(path)))]);
  const pending = [...new Set(binaries)];
  const inspected = new Set<string>();
  while (pending.length) {
    const binary = pending.pop()!;
    if (inspected.has(binary)) continue;
    inspected.add(binary);
    const { stdout } = await execute("/usr/bin/otool", ["-L", binary], { timeout: 15_000, maxBuffer: 1024 * 1024 });
    for (const line of stdout.split("\n").slice(1)) {
      let dependency = line.trim().split(" (", 1)[0];
      if (!dependency) continue;
      if (dependency.startsWith("@loader_path/")) dependency = join(dirname(binary), dependency.slice("@loader_path/".length));
      if (dependency.startsWith("@rpath/")) {
        const { stdout: commands } = await execute("/usr/bin/otool", ["-l", binary], { timeout: 15_000, maxBuffer: 1024 * 1024 });
        const rpaths = [...commands.matchAll(/cmd LC_RPATH\s+cmdsize \d+\s+path (.+?) \(offset/g)].map((match) => match[1]!.replace("@loader_path", dirname(binary)));
        let resolved: string | undefined;
        for (const rpath of rpaths) {
          if (!isAbsolute(rpath)) continue;
          try { resolved = await realpath(join(rpath, dependency.slice("@rpath/".length))); break; } catch {}
        }
        if (!resolved) throw new Error(`cloud media sandbox could not resolve native library: ${dependency}`);
        dependency = resolved;
      }
      if (!isAbsolute(dependency)) throw new Error(`cloud media sandbox requires absolute native library dependencies: ${binary}: ${dependency}`);
      if (dependency.startsWith("/System/Library/") || dependency.startsWith("/usr/lib/")) {
        files.add(dependency);
        continue;
      }
      const path = await realpath(dependency);
      files.add(path);
      if (!inspected.has(path)) pending.push(path);
    }
  }
  const literal = (path: string) => `(literal ${JSON.stringify(path)})`;
  const worker = `(subpath ${JSON.stringify(await realpath(root))})`;
  const allowedReads = [worker, '(vnode-type DIRECTORY)', '(subpath "/System/Library/dyld")', '(subpath "/System/Volumes/Preboot/Cryptexes/OS/System/Library/dyld")', literal("/usr/lib/dyld"), literal("/dev/null"), literal("/dev/urandom"), ...[...files].map(literal)].join(" ");
  return { profile: `(version 1)(allow default)(deny network*)(deny mach-lookup)(deny process-fork)(deny file-read-data (require-not (require-any ${allowedReads})))(deny file-write* (require-not (require-any ${worker} ${literal("/dev/null")})))` };
}
