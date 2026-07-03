import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const packageDir = resolve(scriptDir, "..");
const repoRoot = resolve(packageDir, "..", "..");
const distDir = resolve(packageDir, "dist");

rmSync(distDir, { force: true, recursive: true });

execFileSync(
  "npx",
  ["tsc", "-p", "packages/react/tsconfig.build.json"],
  {
    cwd: repoRoot,
    stdio: "inherit"
  }
);

mkdirSync(distDir, { recursive: true });

const componentStyles = readFileSync(resolve(packageDir, "src/styles.css"), "utf8").replace(
  '@import "../../../tokens/theme.css";',
  '@import "./theme.css";'
);

writeFileSync(resolve(distDir, "styles.css"), componentStyles);
cpSync(resolve(repoRoot, "tokens/theme.css"), resolve(distDir, "theme.css"));
cpSync(resolve(repoRoot, "tokens/variables.css"), resolve(distDir, "variables.css"));
cpSync(resolve(repoRoot, "tokens/tokens.json"), resolve(distDir, "tokens.json"));

const exampleEntry = resolve(distDir, "example.js");
const exampleCode = readFileSync(exampleEntry, "utf8").replace(
  'from "./index";',
  'from "./index.js";'
);

writeFileSync(exampleEntry, exampleCode);
