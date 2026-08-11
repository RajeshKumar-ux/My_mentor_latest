import { spawn } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

/**
 * Real, locally-executed code runner (Python / JavaScript / Java / C++).
 *
 * This session's outbound network policy blocks hosted judge APIs
 * (Piston/Judge0), so execution happens as a local OS process instead —
 * still genuinely running the student's code, not a mock. It is
 * process-level isolation only (temp dir + timeout + resource limits via
 * `ulimit`), appropriate for an authenticated-student demo. Before any
 * public/untrusted rollout, swap the `run()` call below for a containerized
 * sandbox or a hosted judge service (Judge0, Piston) — the call signature
 * here is designed to make that a one-file change.
 */

export type SupportedLanguage = "python" | "javascript" | "java" | "cpp";

export type ExecutionResult = {
  stdout: string;
  stderr: string;
  timedOut: boolean;
  exitCode: number | null;
  executionTimeMs: number;
};

const MAX_OUTPUT_BYTES = 100_000;
const WALL_TIMEOUT_MS = 8000;
const CPU_SECONDS = 8;
const VIRTUAL_MEM_KB = 512_000;

function runProcess(
  cmd: string,
  args: string[],
  cwd: string,
  stdin: string,
  timeoutMs: number
): Promise<{ stdout: string; stderr: string; timedOut: boolean; exitCode: number | null }> {
  return new Promise((resolve) => {
    const child = spawn(cmd, args, {
      cwd,
      env: process.env,
      stdio: ["pipe", "pipe", "pipe"] as const,
    });

    let stdout = "";
    let stderr = "";
    let timedOut = false;
    let settled = false;

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, timeoutMs);

    child.stdout.on("data", (chunk: Buffer) => {
      if (stdout.length < MAX_OUTPUT_BYTES) stdout += chunk.toString("utf8");
    });
    child.stderr.on("data", (chunk: Buffer) => {
      if (stderr.length < MAX_OUTPUT_BYTES) stderr += chunk.toString("utf8");
    });

    child.on("error", (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ stdout, stderr: stderr + `\n${err.message}`, timedOut, exitCode: null });
    });

    child.on("close", (code) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ stdout, stderr, timedOut, exitCode: code });
    });

    child.stdin.on("error", () => {
      /* ignore EPIPE when the program doesn't read stdin */
    });
    child.stdin.write(stdin);
    child.stdin.end();
  });
}

function wrapWithLimits(cmd: string, args: string[]): { cmd: string; args: string[] } {
  const quoted = [cmd, ...args].map((a) => `'${a.replace(/'/g, `'\\''`)}'`).join(" ");
  return {
    cmd: "bash",
    args: ["-c", `ulimit -v ${VIRTUAL_MEM_KB} 2>/dev/null; ulimit -t ${CPU_SECONDS} 2>/dev/null; exec ${quoted}`],
  };
}

export async function executeCode(
  language: SupportedLanguage,
  code: string,
  stdin: string
): Promise<ExecutionResult> {
  const dir = await mkdtemp(path.join(tmpdir(), "digipin-"));
  const start = Date.now();

  try {
    if (language === "python") {
      await writeFile(path.join(dir, "main.py"), code, "utf8");
      const { cmd, args } = wrapWithLimits("python3", ["main.py"]);
      const res = await runProcess(cmd, args, dir, stdin, WALL_TIMEOUT_MS);
      return { ...res, executionTimeMs: Date.now() - start };
    }

    if (language === "javascript") {
      await writeFile(path.join(dir, "main.js"), code, "utf8");
      const { cmd, args } = wrapWithLimits("node", ["main.js"]);
      const res = await runProcess(cmd, args, dir, stdin, WALL_TIMEOUT_MS);
      return { ...res, executionTimeMs: Date.now() - start };
    }

    if (language === "java") {
      await writeFile(path.join(dir, "Main.java"), code, "utf8");
      const compile = await runProcess("javac", ["Main.java"], dir, "", WALL_TIMEOUT_MS);
      if (compile.exitCode !== 0) {
        return {
          stdout: "",
          stderr: compile.stderr || "Compilation failed.",
          timedOut: compile.timedOut,
          exitCode: compile.exitCode,
          executionTimeMs: Date.now() - start,
        };
      }
      const { cmd, args } = wrapWithLimits("java", ["Main"]);
      const res = await runProcess(cmd, args, dir, stdin, WALL_TIMEOUT_MS);
      return { ...res, executionTimeMs: Date.now() - start };
    }

    if (language === "cpp") {
      await writeFile(path.join(dir, "main.cpp"), code, "utf8");
      const compile = await runProcess("g++", ["main.cpp", "-O2", "-o", "main"], dir, "", WALL_TIMEOUT_MS);
      if (compile.exitCode !== 0) {
        return {
          stdout: "",
          stderr: compile.stderr || "Compilation failed.",
          timedOut: compile.timedOut,
          exitCode: compile.exitCode,
          executionTimeMs: Date.now() - start,
        };
      }
      const { cmd, args } = wrapWithLimits("./main", []);
      const res = await runProcess(cmd, args, dir, stdin, WALL_TIMEOUT_MS);
      return { ...res, executionTimeMs: Date.now() - start };
    }

    return {
      stdout: "",
      stderr: `Unsupported language: ${language}`,
      timedOut: false,
      exitCode: 1,
      executionTimeMs: Date.now() - start,
    };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

export function matchOutput(
  actual: string,
  expected: string,
  matchType: "exact" | "contains" | "regex" = "exact"
): boolean {
  const normalize = (s: string) => s.replace(/\r\n/g, "\n").trim();
  const a = normalize(actual);
  const e = normalize(expected);

  if (matchType === "exact") return a === e;
  if (matchType === "contains") return a.includes(e);
  if (matchType === "regex") {
    try {
      return new RegExp(expected, "s").test(a);
    } catch {
      return false;
    }
  }
  return false;
}
