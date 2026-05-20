import { createWriteStream, existsSync, rmSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { spawn } from "node:child_process";
import archiver from "archiver";

const root = process.cwd();
const outDir = resolve(root, "out");
const zipPath = resolve(root, "out.zip");

function cleanArtifacts() {
  rmSync(outDir, { recursive: true, force: true });
  rmSync(zipPath, { force: true });
}

function runBuild() {
  return new Promise((resolveBuild, rejectBuild) => {
    const child = spawn("npx next build --webpack", {
      cwd: root,
      shell: true,
      stdio: "inherit",
    });

    child.on("error", rejectBuild);
    child.on("close", (code) => {
      if (code === 0) {
        resolveBuild();
      } else {
        rejectBuild(new Error(`Build failed with exit code ${code ?? "unknown"}`));
      }
    });
  });
}

function zipOutDirectory() {
  return new Promise((resolveZip, rejectZip) => {
    if (!existsSync(outDir) || !statSync(outDir).isDirectory()) {
      rejectZip(new Error("Output directory 'out' was not generated."));
      return;
    }

    const output = createWriteStream(zipPath);
    const archive = archiver("zip", { zlib: { level: 9 } });

    output.on("close", () => resolveZip(archive.pointer()));
    output.on("error", rejectZip);
    archive.on("error", rejectZip);

    archive.pipe(output);
    archive.directory(outDir, false);
    archive.finalize();
  });
}

async function main() {
  cleanArtifacts();
  await runBuild();
  const sizeBytes = await zipOutDirectory();
  console.log(`Created out.zip (${sizeBytes} bytes).`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
