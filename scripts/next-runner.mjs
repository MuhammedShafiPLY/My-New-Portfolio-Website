import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const args = process.argv.slice(2);
const command = args[0] || "dev";

function canLoadNativeSwc() {
  try {
    require("@next/swc-win32-x64-msvc");
    return true;
  } catch {
    return false;
  }
}

const env = { ...process.env };
const finalArgs = [...args];

if (process.platform === "win32" && (command === "dev" || command === "build")) {
  if (!canLoadNativeSwc()) {
    env.NEXT_TEST_WASM_DIR = path.resolve("node_modules/@next/swc-wasm-nodejs");
  }
  if (!finalArgs.includes("--webpack")) {
    finalArgs.push("--webpack");
  }
}

const nextBin = require.resolve("next/dist/bin/next");
const child = spawn(process.execPath, [nextBin, ...finalArgs], {
  stdio: "inherit",
  env,
});

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
