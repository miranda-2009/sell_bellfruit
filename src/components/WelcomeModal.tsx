"use client";

import { useEffect, useState } from "react";
import { MAX_NAME_LENGTH, setVisitorName, useVisitorName } from "@/lib/visitor";

/** 第一次進站時詢問稱呼 */
export default function WelcomeModal() {
  const saved = useVisitorName();
  const [input, setInput] = useState("");
  const open = saved === null; // 只有「還沒問過」才顯示

  const skip = () => setVisitorName("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setVisitorName(input.trim()); // 空白送出也等同略過
  };

  // 開啟時鎖住背景捲動、Esc 略過
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setVisitorName("");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="welcome-backdrop fixed inset-0 z-[110] flex items-center justify-center bg-ink/40 p-4 backdrop-blur-md">
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        onSubmit={submit}
        className="welcome-panel relative w-full max-w-md overflow-hidden rounded-3xl bg-paper px-6 pt-10 pb-8 text-center shadow-2xl sm:px-10"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute -top-10 -right-6 font-serif text-[10rem] leading-none font-black text-berry/[0.06]"
        >
          霧
        </span>

        <p className="relative text-[11px] tracking-[0.3em] text-ink/50">WELCOME</p>
        <h2 id="welcome-title" className="relative mt-4 font-serif text-3xl font-black">
          歡迎來到<span className="text-berry">霧色果園</span>
        </h2>
        <p className="relative mt-3 text-sm leading-relaxed text-ink/60">先認識一下，該怎麼稱呼你呢？</p>

        <label htmlFor="welcome-name" className="sr-only">
          你的稱呼
        </label>
        <input
          id="welcome-name"
          autoFocus
          autoComplete="nickname"
          maxLength={MAX_NAME_LENGTH}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="例如：小美、王先生"
          className="relative mt-8 w-full rounded-full border border-ink/15 bg-white/70 px-6 py-3.5 text-center text-base outline-none focus:border-berry"
        />

        <button
          type="submit"
          className="relative mt-4 w-full rounded-full bg-berry py-3.5 text-sm text-white transition hover:bg-pearl"
        >
          進入官網
        </button>
        <button
          type="button"
          onClick={skip}
          className="relative mt-3 text-xs text-ink/50 underline-offset-4 transition hover:text-ink hover:underline"
        >
          先略過
        </button>
      </form>
    </div>
  );
}
