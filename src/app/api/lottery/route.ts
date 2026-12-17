import { randomInt } from "node:crypto";
import { appendFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * 抽獎 API：每次呼叫有 WIN_RATE 的機率中獎
 * 中獎的優惠碼會記錄在 data/coupons.csv，開賣時可以用來核對優惠碼是否為真。
 *
 * 機率在伺服器端決定，使用者無法從瀏覽器端竄改結果。
 */

const WIN_RATE = 0.1; // 中獎機率 10%
const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "coupons.csv");
const HEADER = "﻿發放時間,優惠碼,內容\n";

// 去掉容易看錯的字元（0/O、1/I/L）
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const makeCode = () =>
  "WAX-" + Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");

// 用 Excel 開著 coupons.csv 時，Windows 會把檔案鎖住（EBUSY / EPERM）。
// 這時改寫到備用檔，中獎的人照樣拿得到優惠碼，之後再把備用檔的內容併回主檔。
const BACKUP_FILE = path.join(DATA_DIR, "coupons-backup.csv");
const isLocked = (e: unknown) =>
  ["EBUSY", "EPERM", "EACCES"].includes((e as NodeJS.ErrnoException)?.code ?? "");

async function ensureFile(file: string) {
  // flag "wx"：檔案不存在才建立並寫入表頭（同時有多人中獎也不會重複寫表頭）
  await writeFile(file, HEADER, { encoding: "utf8", flag: "wx" }).catch((e) => {
    if (e.code !== "EEXIST") throw e;
  });
}

async function readCodes(file: string) {
  return readFile(file, "utf8").catch(() => "");
}

export async function POST() {
  // randomInt(1000) < 100 → 剛好 10%
  const win = randomInt(1000) < WIN_RATE * 1000;
  if (!win) return Response.json({ win: false });

  await mkdir(DATA_DIR, { recursive: true });

  // 確保優惠碼不重複（主檔和備用檔都要查）
  const existing = (await readCodes(FILE)) + (await readCodes(BACKUP_FILE));
  let code = makeCode();
  while (existing.includes(code)) code = makeCode();

  const time = new Date().toLocaleString("zh-TW", { timeZone: "Asia/Taipei", hour12: false });
  const row = `"${time}","${code}","蓮霧 9 折"\n`;

  try {
    await ensureFile(FILE);
    await appendFile(FILE, row, "utf8");
  } catch (e) {
    if (!isLocked(e)) throw e;
    console.warn(`coupons.csv 被鎖住（可能正用 Excel 開著），改寫到 coupons-backup.csv：${code}`);
    await ensureFile(BACKUP_FILE);
    await appendFile(BACKUP_FILE, row, "utf8");
  }

  return Response.json({ win: true, code });
}
