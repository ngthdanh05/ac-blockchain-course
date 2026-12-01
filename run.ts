import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const lessonsDirectory = join(__dirname, "lessons");
const lessons = readdirSync(lessonsDirectory, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && existsSync(join(lessonsDirectory, entry.name, "test.ts")))
  .map((entry) => entry.name)
  .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));

const args = process.argv.slice(2);
const lesson = args[0];

if (args.length === 1 && lesson === "--list") {
  console.log(lessons.join("\n"));
} else if (args.length !== 1 || !lesson || !lessons.includes(lesson)) {
  console.error("Vui lòng chọn một bài có trong lessons/.");
  console.error("Cách chạy: npm run lesson -- bai1_1");
  console.error(`Các bài hiện có: ${lessons.join(", ")}`);
  process.exitCode = 1;
} else {
  // Chạy trong process riêng để chờ cả tác vụ async và nhận đúng mã lỗi.
  const result = spawnSync(
    process.execPath,
    ["-r", require.resolve("ts-node/register"), join(lessonsDirectory, lesson, "test.ts")],
    { stdio: "inherit", cwd: __dirname },
  );

  if (result.error) {
    console.error(result.error.message);
  }

  process.exitCode = result.status ?? 1;
  if (process.exitCode === 0) {
    console.log(`Đã chạy xong script bài: ${lesson}`);
  } else {
    console.error(`Chạy bài ${lesson} thất bại (mã lỗi ${process.exitCode}).`);
  }
}
