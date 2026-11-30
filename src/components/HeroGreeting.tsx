"use client";

import { setVisitorName, useVisitorName } from "@/lib/visitor";

/** 首頁主視覺上方的個人化歡迎詞 */
export default function HeroGreeting() {
  const name = useVisitorName();
  if (!name) return null; // 沒填稱呼或還在載入，就不顯示

  return (
    <div className="welcome-panel glass mb-6 inline-flex max-w-full items-center gap-3 rounded-full py-2 pr-2 pl-4 text-sm sm:mb-8">
      <span className="h-2 w-2 shrink-0 rounded-full bg-berry" />
      <span className="truncate">
        嗨，<strong className="font-serif font-bold text-berry">{name}</strong>！歡迎來到霧色果園
      </span>
      <button
        type="button"
        onClick={() => setVisitorName(null)}
        className="shrink-0 rounded-full px-3 py-1 text-xs text-ink/50 transition hover:bg-ink/5 hover:text-ink"
      >
        修改
      </button>
    </div>
  );
}
