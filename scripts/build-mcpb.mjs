// Builds dist/koon-mcp.mcpb for Claude Desktop: the server, its dependencies and the koonjs binary of each platform.
import { exec } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const run = promisify(exec);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const bundle = join(dist, "bundle");
const MCPB = "npx -y @anthropic-ai/mcpb@2.1.2";
const TARGETS = [["win32", "x64"], ["win32", "arm64"], ["darwin", "arm64"], ["darwin", "x64"]];

rmSync(dist, { recursive: true, force: true });

// One npm ci per platform, so every binary is checked against the integrity in package-lock.json
async function install([os, cpu]) {
  const dir = join(dist, `${os}-${cpu}`);
  mkdirSync(dir, { recursive: true });
  for (const file of ["package.json", "package-lock.json"]) cpSync(join(root, file), join(dir, file));
  await run(`npm ci --omit=dev --ignore-scripts --no-audit --no-fund --os=${os} --cpu=${cpu}`, { cwd: dir });
  return join(dir, "node_modules");
}
const [modules, ...others] = await Promise.all([...TARGETS.map(install), run("npm run build", { cwd: root })]);
others.pop();

mkdirSync(bundle);
cpSync(modules, join(bundle, "node_modules"), { recursive: true });
for (const other of others) cpSync(join(other, "@koonjs"), join(bundle, "node_modules", "@koonjs"), { recursive: true });
for (const item of ["build", "package.json", "README.md", "LICENSE"]) cpSync(join(root, item), join(bundle, item), { recursive: true });

const { version, engines } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const manifest = JSON.parse(readFileSync(join(root, "mcpb", "manifest.json"), "utf8"));
manifest.version = version;
manifest.compatibility.runtimes.node = engines.node;
writeFileSync(join(bundle, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

const { stdout } = await run(`${MCPB} pack "${bundle}" "${join(dist, "koon-mcp.mcpb")}"`, { cwd: root, maxBuffer: 64 * 1024 * 1024 });
console.log(stdout.split("\n").slice(-16).join("\n"));
