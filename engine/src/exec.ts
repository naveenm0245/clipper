import { spawn } from "node:child_process";
import { basename } from "node:path";

export type RunResult = { stdout: Buffer; stderr: string };

/** Runs a command, collecting output. Rejects with the tail of stderr on a non-zero exit. */
export function run(cmd: string, args: string[]): Promise<RunResult> {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ["ignore", "pipe", "pipe"] });
    const out: Buffer[] = [];
    let err = "";
    p.stdout.on("data", (d: Buffer) => out.push(d));
    p.stderr.on("data", (d: Buffer) => {
      if (err.length < 20_000_000) err += d.toString();
    });
    p.on("error", (e) => reject(new Error(`Could not start ${basename(cmd)}: ${e.message}`)));
    p.on("close", (code) => {
      if (code === 0) resolve({ stdout: Buffer.concat(out), stderr: err });
      else reject(new Error(`${basename(cmd)} failed (exit ${code}): ${tail(err)}`));
    });
  });
}

export function tail(s: string, lines = 6): string {
  return s.trim().split("\n").slice(-lines).join("\n");
}

/** Logs go to stderr: stdout carries the MCP protocol. */
export function log(...args: unknown[]) {
  console.error("[reel-engine]", ...args);
}
