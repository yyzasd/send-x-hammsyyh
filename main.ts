// send-x entrypoint: publish the prepared X post link by copying POST.json
// from the bot workspace into the output directory, after validating it.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POST.json");
const targetPath = join(outDir, "POST.json");

// A valid post link looks like https://x.com/<handle>/status/<digits>
const postLinkPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

async function main(): Promise<void> {
  const raw = await readFile(sourcePath, "utf8");
  const payload = JSON.parse(raw) as { url?: unknown };

  if (typeof payload.url !== "string" || !postLinkPattern.test(payload.url)) {
    console.error(
      "Expected POST.json to contain a url like https://x.com/<handle>/status/<digits>",
    );
    throw new Error(
      `POST.json at ${sourcePath} does not contain a valid post url`,
    );
  }

  await mkdir(outDir, { recursive: true });
  await writeFile(targetPath, raw, "utf8");

  console.log(`Post link verified: ${payload.url}`);
  console.log(`POST.json copied to ${targetPath}`);
}

main().catch((error: unknown) => {
  console.error("send-x failed:", error instanceof Error ? error.message : error);
  process.exit(1);
});
