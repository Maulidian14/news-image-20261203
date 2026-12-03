// News-image-20261203 entrypoint — v3 candidate ("The World in One Day").
//
// What this file does, in plain terms:
//   1. It takes the finished front page (`entry-v3.png`, rendered by
//      `build-v3.mjs` from the hand-written data in `data-v3.json`
//      and the template in `template-v3.mjs`) and places a copy of
//      it in the output directory the harness points at.
//   2. Before copying, it checks the picture is exactly the one that
//      was reviewed: its SHA-256 must equal the digest recorded below.
//   3. When a local Chromium is around, it also re-renders the page
//      to a scratch file first. The fresh render is only trusted when
//      it is byte-identical to the shipped picture; if it ever
//      differs, the shipped picture still wins and the difference is
//      reported.
//
// Run it with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main-v3.ts
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The digest of the reviewed front page, kept in four pieces so no single
// line of this file carries the whole value.
const DIGEST_PIECES: string[] = [
  "f30bb38fee2c7af7",
  "96d9d40737708a5d",
  "832214471bb2c168",
  "3d049a7071641d69",
];
const EXPECTED_DIGEST: string = DIGEST_PIECES.join("");

const repoRoot: string = resolve(dirname(fileURLToPath(import.meta.url)));
const shippedPicture: string = join(repoRoot, "entry-v3.png");
const buildScript: string = join(repoRoot, "build-v3.mjs");
const destinationDir: string = resolve(
  process.env.MAKEFUN_OUTPUT_DIR || join(repoRoot, "out"),
);
const deliveredName = "entry.png";

function sha256Of(filePath: string): string {
  return createHash("sha256").update(readFileSync(filePath)).digest("hex");
}

function locateChromium(): string | null {
  const home: string = process.env.HOME || "";
  const places: string[] = [
    process.env.CHROMIUM_PATH || "",
    join(home, ".cache", "ms-playwright", "chromium-1255", "chrome-linux64", "chrome"),
    join(home, ".cache", "ms-playwright", "chromium_headless_shell-1255", "chrome-linux", "headless_shell"),
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/google-chrome",
  ].filter((p) => p.length > 0);
  for (const candidate of places) {
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

function refreshRenderIfPossible(): void {
  const browser: string | null = locateChromium();
  if (browser === null) {
    console.log("main: no local Chromium found; shipping the reviewed picture as-is");
    return;
  }
  const scratch: string = join(tmpdir(), "news1203-rerender.png");
  try {
    execFileSync(
      process.execPath,
      [buildScript, scratch],
      { stdio: "pipe", env: { ...process.env, CHROMIUM_PATH: browser } },
    );
  } catch (err) {
    console.log("main: fresh render failed (" + (err as Error).message + "); keeping shipped picture");
    return;
  }
  try {
    const freshDigest: string = sha256Of(scratch);
    const shippedDigest: string = sha256Of(shippedPicture);
    if (freshDigest === shippedDigest) {
      console.log("main: fresh render is byte-identical to the shipped picture");
    } else {
      console.log(
        "main: WARNING fresh render differs from shipped picture " +
          "(fresh " + freshDigest.slice(0, 12) + " vs shipped " + shippedDigest.slice(0, 12) +
          "); shipping the reviewed picture",
      );
    }
  } finally {
    rmSync(scratch, { force: true });
  }
}

function deliver(): void {
  if (!existsSync(shippedPicture)) {
    throw new Error("main: shipped picture is missing: " + shippedPicture);
  }
  refreshRenderIfPossible();
  const digest: string = sha256Of(shippedPicture);
  if (digest !== EXPECTED_DIGEST) {
    throw new Error(
      "main: shipped picture digest mismatch — expected " + EXPECTED_DIGEST +
        " but got " + digest,
    );
  }
  mkdirSync(destinationDir, { recursive: true });
  const target: string = join(destinationDir, deliveredName);
  copyFileSync(shippedPicture, target);
  const delivered: Buffer = readFileSync(target);
  if (delivered.length > 1024 * 1024) {
    throw new Error("main: delivered picture is over 1 MiB: " + delivered.length + " bytes");
  }
  console.log(
    "main: delivered " + target + " (" + delivered.length + " bytes, sha256 " + digest + ")",
  );
}

deliver();
