import { appendFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * 搶先登記 API
 * 收到的資料會存到專案根目錄的 data/waitlist.csv（可以直接用 Excel 開啟）。
 *
 * 注意：這個做法只適合在自己的電腦或自己的主機上執行。
 * 若部署到 Vercel 這類平台，檔案不會被保留，需要改接資料庫或表單服務。
 */

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "waitlist.csv");
const HEADER = "﻿登記時間,Email,稱呼,有興趣的品項\n"; // ﻿ 讓 Excel 正確顯示中文

const INTERESTS = ["家庭分享箱", "精選禮盒", "黑珍珠大果", "都有興趣"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// CSV 欄位跳脫，並防止以 = + - @ 開頭的內容在 Excel 被當成公式執行
const csv = (value: string) => {
  let v = value.replace(/[\r\n]+/g, " ").trim();
  if (/^[=+\-@]/.test(v)) v = `'${v}`;
  return `"${v.replace(/"/g, '""')}"`;
};

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "資料格式錯誤" }, { status: 400 });
  }

  // 防機器人：隱藏欄位有值就假裝成功、不儲存
  if (typeof body.website === "string" && body.website !== "") {
    return Response.json({ ok: true });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const name = String(body.name ?? "").trim().slice(0, 50);
  const interest = INTERESTS.includes(String(body.interest)) ? String(body.interest) : "都有興趣";

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return Response.json({ ok: false, error: "請輸入正確的 Email" }, { status: 400 });
  }

  await mkdir(DATA_DIR, { recursive: true });
  // flag "wx"：檔案不存在才建立並寫入表頭（同時有多人登記也不會重複寫表頭）
  await writeFile(FILE, HEADER, { encoding: "utf8", flag: "wx" }).catch((e) => {
    if (e.code !== "EEXIST") throw e;
  });
  const existing = await readFile(FILE, "utf8");

  // 同一個 Email 不重複登記
  if (existing.toLowerCase().includes(`"${email}"`)) {
    return Response.json({ ok: true, duplicate: true });
  }

  const time = new Date().toLocaleString("zh-TW", { timeZone: "Asia/Taipei", hour12: false });
  await appendFile(FILE, [time, email, name, interest].map(csv).join(",") + "\n", "utf8");

  return Response.json({ ok: true });
}
