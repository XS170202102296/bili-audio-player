// 克隆仓库后首次构建前自动补齐图标：
// 仓库里只提交了矢量源图 app-icon.svg（文本），Tauri 构建需要的 PNG / ICO
// 由 `tauri icon` 在本机按需重建，结果与发布版保持一致风格。
// 已存在图标时直接跳过（不影响正常的 `npm run build`）。
import { existsSync, copyFileSync, mkdirSync } from "node:fs";
import { execSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const required = [
  "src-tauri/icons/32x32.png",
  "src-tauri/icons/128x128.png",
  "src-tauri/icons/128x128@2x.png",
  "src-tauri/icons/icon.ico",
  "public/app-icon-128.png",
];

if (required.every((p) => existsSync(join(root, p)))) {
  process.exit(0);
}

const svg = join(root, "app-icon.svg");
if (!existsSync(svg)) {
  console.warn("[ensure-icons] 缺少 app-icon.svg，跳过图标重建");
  process.exit(0);
}

console.log("[ensure-icons] 未检测到构建图标，正在从 app-icon.svg 生成…");
try {
  execSync("npx tauri icon app-icon.svg", { cwd: root, stdio: "inherit" });
  const out128 = join(root, "src-tauri/icons/128x128.png");
  const pubDir = join(root, "public");
  if (!existsSync(pubDir)) mkdirSync(pubDir, { recursive: true });
  if (existsSync(out128)) copyFileSync(out128, join(pubDir, "app-icon-128.png"));
} catch (e) {
  console.warn("[ensure-icons] 图标重建失败（可手动执行 `npx tauri icon app-icon.svg`）：", e.message);
}
