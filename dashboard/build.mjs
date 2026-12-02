// Builds one dashboard per language from dashboard/master.yaml + dashboard/i18n/<lang>.yaml.
//
//   node dashboard/build.mjs            -> dashboard/build/home.en.yaml, home.cs.yaml, ...
//
// Placeholders look like [[key]]. Multi-line texts keep the indentation of the line the
// placeholder is on, so they can sit inside YAML block scalars (">-").
// The build fails if a language is missing a key used by master.yaml, or defines a key
// the master doesn't use (usually a typo).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const master = fs.readFileSync(path.join(dir, "master.yaml"), "utf8").replace(/\r\n/g, "\n");
const PLACEHOLDER = /\[\[([a-z0-9_]+)\]\]/g;

// Minimal parser for the i18n files: "key: value", "key: \"value\"", "key: |" + indented block.
function parseI18n(text) {
  const out = {};
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const m = line.match(/^([a-z0-9_]+):\s?(.*)$/);
    if (!m) throw new Error(`Cannot parse line ${i + 1}: ${line}`);
    const [, key, rest] = m;
    if (rest.trim() === "|") {
      const block = [];
      while (i + 1 < lines.length && (lines[i + 1].startsWith("  ") || lines[i + 1].trim() === "")) {
        block.push(lines[++i].replace(/^  /, ""));
      }
      out[key] = block.join("\n").replace(/\s+$/, "");
    } else if (rest.trim().startsWith('"')) {
      const q = rest.trim().match(/^"(.*)"(\s+#.*)?$/);
      if (!q) throw new Error(`Unterminated quote on line ${i + 1}`);
      out[key] = q[1];
    } else {
      out[key] = rest.replace(/\s+#.*$/, "").trim();
    }
  }
  return out;
}

const used = new Set();
for (const line of master.split("\n")) {
  if (line.trimStart().startsWith("#")) continue;
  for (const m of line.matchAll(PLACEHOLDER)) used.add(m[1]);
}

const langs = fs.readdirSync(path.join(dir, "i18n")).filter((f) => f.endsWith(".yaml")).map((f) => f.slice(0, -5));
fs.mkdirSync(path.join(dir, "build"), { recursive: true });
let failed = false;

for (const lang of langs) {
  const t = parseI18n(fs.readFileSync(path.join(dir, "i18n", `${lang}.yaml`), "utf8"));
  const missing = [...used].filter((k) => !(k in t));
  const unused = Object.keys(t).filter((k) => !used.has(k));
  if (missing.length || unused.length) {
    failed = true;
    if (missing.length) console.error(`[${lang}] missing keys: ${missing.join(", ")}`);
    if (unused.length) console.error(`[${lang}] keys not used by master.yaml: ${unused.join(", ")}`);
    continue;
  }
  const result = master
    .split("\n")
    .map((line) => {
      if (line.trimStart().startsWith("#")) return line;
      const indent = line.match(/^\s*/)[0];
      return line.replace(PLACEHOLDER, (_, k) => t[k].split("\n").join("\n" + indent));
    })
    .join("\n");
  const header = `# GENERATED from dashboard/master.yaml + dashboard/i18n/${lang}.yaml by dashboard/build.mjs.\n# Do not edit by hand: edit the master or the i18n file and rebuild.\n`;
  const outFile = path.join(dir, "build", `home.${lang}.yaml`);
  fs.writeFileSync(outFile, header + result.replace(/^(# Master dashboard[\s\S]*?rebuild; never edit dashboard\/build\/\*\.\n)/, ""));
  console.log(`built ${path.relative(process.cwd(), outFile)}`);
}
process.exit(failed ? 1 : 0);
