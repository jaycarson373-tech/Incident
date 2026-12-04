import { execFileSync } from "node:child_process";
import {
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
} from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const [id, input] = process.argv.slice(2);
const ids = Array.from(
  readFileSync(new URL("../src/config.ts", import.meta.url), "utf8").matchAll(
    /\bid:\s*"(\d+)"/g,
  ),
  (match) => match[1],
);
if (!ids.includes(id) || !input)
  throw new Error(
    "Usage: npm run import:tape -- <existing tape ID> <video file>",
  );
const duration = Number(
  execFileSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-show_entries",
      "format=duration",
      "-of",
      "default=noprint_wrappers=1:nokey=1",
      input,
    ],
    { encoding: "utf8" },
  ).trim(),
);
if (!(duration > 0 && Number.isFinite(duration)))
  throw new Error("Could not read clip duration.");
const destination = fileURLToPath(new URL("../public/tapes/", import.meta.url));
const temp = mkdtempSync(join(destination, ".import-"));
const output = join(temp, "web.mp4");
try {
  // Leave room for audio and container overhead under the per-file budget.
  const rate = Math.min(
    1700,
    Math.floor((18_000_000 * 8) / duration / 1000) - 112,
  );
  if (rate < 100)
    throw new Error(
      "This recording is too long for the web clip budget. Trim it and retry.",
    );
  execFileSync(
    "ffmpeg",
    [
      "-hide_banner",
      "-loglevel",
      "error",
      "-i",
      input,
      "-map",
      "0:v:0",
      "-map",
      "0:a:0?",
      "-vf",
      "scale=w='min(720,iw)':h='min(1280,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2",
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-crf",
      "23",
      "-maxrate",
      rate + "k",
      "-bufsize",
      rate * 2 + "k",
      "-c:a",
      "aac",
      "-b:a",
      "96k",
      "-movflags",
      "+faststart",
      output,
    ],
    { stdio: "inherit" },
  );
  if (statSync(output).size > 20_000_000)
    throw new Error("Clip exceeded the web size budget. Trim it and retry.");
  renameSync(output, join(destination, id + ".mp4"));
  console.log("Prepared public/tapes/" + id + ".mp4");
} finally {
  rmSync(temp, { recursive: true, force: true });
}
