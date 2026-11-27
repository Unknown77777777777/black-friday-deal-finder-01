// DoorBuster — entrypoint: salin app/ + screenshots/ ke output lalu tulis dossier.json.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Membutuhkan Node 22+. Tidak ada dependensi di luar stdlib + vendor/makefun-frontend.ts.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { buildDossier, DossierError } from "./vendor/makefun-frontend.ts";

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
} as const;

const root = resolve(import.meta.dirname);
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

function fail(message: string, err?: unknown): never {
  console.error(`[main] ERROR: ${message}`);
  if (err !== undefined) console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
}

function validateInputs(): void {
  const appDir = join(root, "app");
  const shotsDir = join(root, "screenshots");
  if (!existsSync(join(appDir, "index.html"))) {
    fail(`app/index.html tidak ditemukan di ${appDir}`);
  }
  if (!existsSync(shotsDir) || !statSync(shotsDir).isDirectory()) {
    fail(`screenshots/ tidak ditemukan di ${shotsDir}`);
  }
  const shots = readdirSync(shotsDir).filter((n) => !n.startsWith("."));
  if (shots.length === 0) fail("screenshots/ kosong — butuh 4 JPEG");
  for (const name of shots) {
    const size = statSync(join(shotsDir, name)).size;
    if (size > CAPS.screenshots.max_bytes) {
      fail(`screenshots/${name} ${size} byte, melebihi batas ${CAPS.screenshots.max_bytes}`);
    }
  }
  console.log(`[main] input OK: app/ + ${shots.length} screenshot (${shots.join(", ")})`);
}

function main(): void {
  validateInputs();

  try {
    rmSync(outDir, { recursive: true, force: true });
    mkdirSync(outDir, { recursive: true });
    cpSync(join(root, "app"), join(outDir, "app"), { recursive: true });
    cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });
  } catch (err) {
    fail(`gagal menyalin app/ dan screenshots/ ke ${outDir}`, err);
  }
  console.log(`[main] disalin ke ${outDir}`);

  let dossier: Uint8Array;
  try {
    dossier = buildDossier(outDir, CAPS);
  } catch (err) {
    if (err instanceof DossierError) fail(`buildDossier gagal (${err.limit ?? "unknown"}): ${err.message}`);
    fail("buildDossier gagal", err);
  }

  const dossierPath = join(outDir, "dossier.json");
  try {
    writeFileSync(dossierPath, dossier);
  } catch (err) {
    fail(`gagal menulis ${dossierPath}`, err);
  }
  console.log(`[main] OK: ${dossierPath} (${dossier.length} byte)`);
}

main();
