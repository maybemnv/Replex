import { execFile, spawnSync } from "node:child_process";
import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { describe, expect, it } from "vitest";
import { createCloudMediaSandbox } from "../src/cloud-media-policy.js";

describe("cloud media process isolation", () => {
  it.skipIf(process.platform === "darwin")("refuses execution without the supported OS sandbox", async () => {
    await expect(createCloudMediaSandbox(tmpdir(), [])).rejects.toThrow(/requires a supported OS sandbox/);
  });

  it.skipIf(process.platform !== "darwin" || !existsSync("/System/Library/Desktop Pictures/Solid Colors/Gold.png"))("denies secondary system media outside the authorized runtime files", async () => {
    const worker = await realpath(await mkdtemp(join(tmpdir(), "replex-sandbox-system-media-")));
    try {
      const source = "/System/Library/Desktop Pictures/Solid Colors/Gold.png";
      expect((await readFile(source)).byteLength).toBeGreaterThan(0);
      const sandbox = await createCloudMediaSandbox(worker, ["/bin/cat"]);
      const result = spawnSync("/usr/bin/sandbox-exec", ["-p", sandbox.profile, "/bin/cat", source], { encoding: "utf8", timeout: 15_000 });
      expect(result.status).not.toBe(0);
      expect(result.stdout).toBe("");
    } finally {
      await rm(worker, { recursive: true, force: true });
    }
  });

  it.skipIf(process.platform !== "darwin")("permits worker reads while denying unrelated file reads and writes", async () => {
    const parent = await realpath(await mkdtemp(join(tmpdir(), "replex-sandbox-test-")));
    const worker = join(parent, "worker");
    await mkdir(worker);
    const outside = join(parent, "outside.txt");
    const inside = join(worker, "inside.txt");
    await writeFile(outside, "outside-secret");
    await writeFile(inside, "worker-data");
    try {
      const sandbox = await createCloudMediaSandbox(worker, ["/bin/cat", "/bin/cp"]);
      const run = (binary: string, args: string[]) => spawnSync("/usr/bin/sandbox-exec", ["-p", sandbox.profile, binary, ...args], { encoding: "utf8", timeout: 15_000 });
      expect(run("/bin/cat", [inside]).stdout).toBe("worker-data");
      const denied = run("/bin/cat", [outside]);
      expect(denied.status).not.toBe(0);
      expect(denied.stdout).not.toContain("outside-secret");
      expect(run("/bin/cp", [inside, outside]).status).not.toBe(0);
      expect(await readFile(outside, "utf8")).toBe("outside-secret");
    } finally {
      await rm(parent, { recursive: true, force: true });
    }
  });

  it.skipIf(process.platform !== "darwin")("denies loopback connections while the same client can connect outside the sandbox", async () => {
    const worker = await realpath(await mkdtemp(join(tmpdir(), "replex-sandbox-network-")));
    let requests = 0;
    const server = createServer((_request, response) => { requests++; response.end("reachable"); });
    await new Promise<void>((resolvePromise) => server.listen(0, "127.0.0.1", resolvePromise));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("test server has no address");
    const url = `http://127.0.0.1:${address.port}/`;
    const execute = promisify(execFile);
    try {
      const sandbox = await createCloudMediaSandbox(worker, ["/usr/bin/curl"]);
      await expect(execute("/usr/bin/sandbox-exec", ["-p", sandbox.profile, "/usr/bin/curl", "--noproxy", "*", "--connect-timeout", "2", url], { timeout: 5000 })).rejects.toThrow();
      expect(requests).toBe(0);
      const result = await execute("/usr/bin/curl", ["--noproxy", "*", "--connect-timeout", "2", url], { timeout: 5000 });
      expect(result.stdout).toBe("reachable");
      expect(requests).toBe(1);
    } finally {
      await new Promise<void>((resolvePromise, reject) => server.close((error) => error ? reject(error) : resolvePromise()));
      await rm(worker, { recursive: true, force: true });
    }
  });
});
