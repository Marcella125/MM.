import { readFileSync, readdirSync } from "node:fs";
import { posix, relative } from "node:path";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
if (process.env.VERCEL && base) throw new Error("Unset NEXT_PUBLIC_BASE_PATH on Vercel");
const { VERCEL_ENV, VERCEL_GIT_COMMIT_REF } = process.env;
if (VERCEL_ENV === "production" && VERCEL_GIT_COMMIT_REF && VERCEL_GIT_COMMIT_REF !== "main") {
  throw new Error("Production deployments must use main");
}

// Match exact case even when running on a case-insensitive filesystem.
const files = new Set(
  readdirSync("out", { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => posix.join(relative("out", entry.parentPath).replaceAll("\\", "/"), entry.name))
);
const checked = new Set();

function check(file, value) {
  if (!value || /^(#|\/\/|[a-z]+:)/i.test(value)) return;
  const url = new URL(value, `https://export.invalid${base}/${file}`);
  const path = decodeURIComponent(url.pathname);
  const target = path.slice(base.length + 1);
  if (!path.startsWith(base + "/") ||
      !(files.has(target) || files.has(posix.join(target, "index.html")))) {
    throw new Error(`${file} references a missing or incorrectly prefixed file: ${value}`);
  }
  if (target.startsWith("assets/")) {
    throw new Error(`Use a static image import for ${value} in ${file}`);
  }
  checked.add(path);
}

for (const file of files) {
  if (file.endsWith(".js")) {
    // The sound provider loads its track on demand, outside the HTML.
    const js = readFileSync("out/" + file, "utf8");
    for (const [, value] of js.matchAll(/"((?:\/[^"/]+)*\/(?:assets|audio)\/[^"]+)"/g)) {
      check(file, value);
    }
    continue;
  }
  if (!/\.(html|css)$/.test(file)) continue;
  // Skip serialized React payloads, keeping the opening tags for script src.
  const source = readFileSync("out/" + file, "utf8")
    .replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, "$1")
    .replaceAll("&quot;", '"');
  if (file.endsWith(".html")) {
    for (const [, value] of source.matchAll(/\s(?:src|href|poster)="([^"]+)"/g)) {
      check(file, value);
    }
  }
  for (const [, , value] of source.matchAll(/url\(\s*(["']?)(.*?)\1\s*\)/g)) {
    check(file, value);
  }
}
console.log(`Verified ${checked.size} local URLs under ${base}/`);
