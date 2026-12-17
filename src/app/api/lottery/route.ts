import { randomInt } from "node:crypto";

/**
 * 抽獎 API：每次呼叫有 WIN_RATE 的機率中獎，中獎就回傳一組優惠碼。
 *
 * 機率在伺服器端決定，使用者無法從瀏覽器端竄改結果。
 * 優惠碼不會存到任何地方（Vercel 的伺服器不能寫檔案），所以開賣時無法核對真假。
 */

const WIN_RATE = 0.1; // 中獎機率 10%

// 去掉容易看錯的字元（0/O、1/I/L）
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const makeCode = () =>
  "WAX-" + Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");

export async function POST() {
  // randomInt(1000) < 100 → 剛好 10%
  const win = randomInt(1000) < WIN_RATE * 1000;
  if (!win) return Response.json({ win: false });

  return Response.json({ win: true, code: makeCode() });
}
