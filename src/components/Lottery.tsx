"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

type Result = { win: boolean; code?: string };
type Phase = "ready" | "drawing" | "revealed";

const STORAGE_KEY = "wax-lottery-2026";
const CARDS = ["霧", "色", "果"];

// 讀寫瀏覽器紀錄（每台裝置抽一次）；無痕模式等情況可能失敗，所以都包 try/catch
const loadResult = (): Result | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Result) : null;
  } catch {
    return null;
  }
};
const saveResult = (r: Result) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(r));
  } catch {}
};

export default function Lottery() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>("ready");
  const [picked, setPicked] = useState<number | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const pathname = usePathname();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // 打開時：如果已經中獎過，直接顯示那張優惠券（沒中的紀錄不保留，可以一直抽）
  const openModal = () => {
    const saved = loadResult();
    if (saved?.win) {
      setResult(saved);
      setPhase("revealed");
      setPicked(null);
    }
    setOpen(true);
  };

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  // 開啟時鎖住背景捲動、按 Esc 關閉、焦點移到關閉鈕
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const draw = async (index: number) => {
    if (phase !== "ready") return;
    setPicked(index);
    setPhase("drawing");
    setError("");
    try {
      // 至少晃動 1.2 秒，增加期待感
      const [res] = await Promise.all([
        fetch("/api/lottery", { method: "POST" }),
        new Promise((r) => setTimeout(r, 1200)),
      ]);
      if (!res.ok) throw new Error();
      const data = (await res.json()) as Result;
      setResult(data);
      setAttempts((n) => n + 1);
      if (data.win) saveResult(data); // 只記住中獎結果
      setPhase("revealed");
    } catch {
      setError("連線有問題，請再試一次");
      setPicked(null);
      setPhase("ready");
    }
  };

  // 沒中：把牌翻回去，再抽一次
  const retry = () => {
    setPicked(null);
    setResult(null);
    setPhase("ready");
  };

  const copy = async () => {
    if (!result?.code) return;
    try {
      await navigator.clipboard.writeText(result.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  // 小遊戲頁不顯示，避免玩遊戲時誤觸
  if (pathname.startsWith("/game")) return null;

  return (
    <>
      {/* 浮動按鈕 */}
      <button
        ref={triggerRef}
        type="button"
        onClick={openModal}
        className="pulse-ring fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-berry py-3 pr-5 pl-4 text-sm text-white shadow-lg transition hover:scale-105 hover:bg-pearl sm:right-8 sm:bottom-8"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 font-serif text-xs">
          抽
        </span>
        抽 9 折優惠券
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={close}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lottery-title"
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-paper px-5 pt-6 pb-8 shadow-2xl sm:max-w-xl sm:rounded-3xl sm:px-10 sm:pt-8 sm:pb-10"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="關閉"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full text-xl text-ink/50 transition hover:bg-ink/5 hover:text-ink"
            >
              ✕
            </button>

            <p className="text-[11px] tracking-[0.3em] text-ink/50">LUCKY DRAW</p>
            <h2 id="lottery-title" className="mt-3 font-serif text-2xl font-black sm:text-3xl">
              {phase === "revealed" && result
                ? result.win
                  ? "恭喜中獎！"
                  : "差一點點！"
                : "翻開一張，試試手氣"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">
              {phase === "revealed" && result
                ? result.win
                  ? "你抽中了蓮霧 9 折優惠券，開賣時結帳輸入優惠碼即可使用。"
                  : "這次沒有抽中，沒關係，可以再抽一次！"
                : attempts > 0
                  ? `已經抽了 ${attempts} 次，再選一張，這次會中嗎？`
                  : "三張牌裡藏著蓮霧 9 折優惠券，每次中獎機率 10%，沒中可以一直抽到中為止！"}
            </p>

            {/* 三張牌 */}
            {phase !== "revealed" || picked !== null ? (
              <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
                {CARDS.map((char, i) => {
                  const isPicked = picked === i;
                  const flipped = isPicked && phase === "revealed";
                  const dimmed = picked !== null && !isPicked;
                  return (
                    <button
                      key={char}
                      type="button"
                      onClick={() => draw(i)}
                      disabled={phase !== "ready"}
                      aria-label={`翻開第 ${i + 1} 張牌`}
                      className={`flip-scene aspect-[3/4] transition duration-500 ${
                        dimmed ? "scale-95 opacity-30" : ""
                      } ${phase === "ready" ? "cursor-pointer hover:-translate-y-1" : "cursor-default"}`}
                    >
                      <div
                        className={`flip-card h-full w-full ${flipped ? "is-flipped" : ""} ${
                          isPicked && phase === "drawing" ? "shuffling" : ""
                        }`}
                      >
                        {/* 牌背 */}
                        <div className="flip-face flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-pearl text-paper shadow-lg">
                          <span className="absolute inset-2 rounded-xl border border-paper/20" />
                          <span className="font-serif text-4xl font-black sm:text-5xl">{char}</span>
                          <span className="mt-2 text-[10px] tracking-[0.3em] text-paper/60">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                        {/* 牌面（結果） */}
                        <div
                          className={`flip-face flip-back flex flex-col items-center justify-center rounded-2xl shadow-lg ${
                            result?.win ? "bg-berry text-white" : "bg-white text-ink"
                          }`}
                        >
                          {result?.win ? (
                            <>
                              <span className="font-serif text-4xl font-black sm:text-5xl">9折</span>
                              <span className="mt-1 text-[10px] tracking-widest">中獎</span>
                            </>
                          ) : (
                            <>
                              <span className="font-serif text-2xl font-bold sm:text-3xl">謝謝</span>
                              <span className="font-serif text-2xl font-bold sm:text-3xl">參加</span>
                            </>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : null}

            {phase === "drawing" && (
              <p className="mt-6 text-center text-sm text-ink/60" role="status">
                抽獎中…
              </p>
            )}
            {error && (
              <p className="mt-6 text-center text-sm text-berry" role="alert">
                {error}
              </p>
            )}

            {/* 中獎：優惠券 */}
            {phase === "revealed" && result?.win && result.code && (
              <div className="mt-8">
                <div className="relative flex overflow-hidden rounded-2xl bg-berry text-white">
                  <div className="flex-1 px-6 py-5">
                    <p className="text-[10px] tracking-[0.3em] text-white/70">COUPON</p>
                    <p className="mt-1 font-serif text-3xl font-black">蓮霧 9 折</p>
                    <p className="mt-1 text-xs text-white/70">霧色果園・開賣時結帳使用</p>
                  </div>
                  {/* 票券打孔虛線 */}
                  <div className="relative w-px border-l-2 border-dashed border-white/40">
                    <span className="absolute -top-3 -left-3 h-6 w-6 rounded-full bg-paper" />
                    <span className="absolute -bottom-3 -left-3 h-6 w-6 rounded-full bg-paper" />
                  </div>
                  <div className="flex flex-col items-center justify-center px-5 py-5">
                    <p className="text-[10px] text-white/70">優惠碼</p>
                    <p className="mt-1 font-mono text-base font-bold tracking-wider sm:text-lg">{result.code}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copy}
                  className="mt-4 w-full rounded-full bg-ink py-3.5 text-sm text-paper transition hover:bg-pearl"
                >
                  {copied ? "已複製 ✓" : "複製優惠碼"}
                </button>
                <p className="mt-3 text-center text-xs text-ink/50">
                  建議截圖保存。留下 Email，開賣時提醒你使用：
                </p>
              </div>
            )}

            {/* 沒中：再抽一次 */}
            {phase === "revealed" && result && !result.win && (
              <button
                type="button"
                onClick={retry}
                className="mt-8 w-full rounded-full bg-berry py-3.5 text-sm text-white transition hover:bg-pearl"
              >
                再抽一次
              </button>
            )}

            {/* 中獎：導向登記，開賣時提醒使用 */}
            {phase === "revealed" && result?.win && (
              <Link
                href="/#signup"
                onClick={close}
                className="mt-4 block w-full rounded-full border border-ink/20 py-3.5 text-center text-sm transition hover:border-berry hover:text-berry"
              >
                開賣通知我
              </Link>
            )}

            <p className="mt-6 text-center text-[11px] leading-relaxed text-ink/40">
              每台裝置限領一張優惠券。優惠使用方式以開賣時公告為準。
            </p>
          </div>
        </div>
      )}
    </>
  );
}
