"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

// 首頁區塊用 "/#xxx"，在其他分頁點擊時也能回到首頁對應位置
const links = [
  { no: "01", href: "/#shop", label: "商品" },
  { no: "02", href: "/#farm", label: "果園" },
  { no: "03", href: "/blog", label: "文章" },
  { no: "04", href: "/game", label: "小遊戲" },
  { no: "05", href: "/#faq", label: "問答" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // 分頁（/blog、/game）在該頁時標示為目前位置
  const isActive = (href: string) => !href.includes("#") && pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-8">
      <nav className="glass mx-auto max-w-7xl rounded-2xl bg-paper/80 px-5 py-3 sm:px-7">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-baseline gap-3">
            <span className="font-serif text-xl font-black tracking-wider">
              霧色<span className="text-berry">果園</span>
            </span>
            <span className="hidden text-[10px] tracking-[0.3em] text-ink/50 sm:inline">
              WAX APPLE FARM
            </span>
          </Link>

          <ul className="hidden items-center gap-6 md:flex lg:gap-9">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group flex items-baseline gap-1.5 text-sm">
                  <span
                    className={`text-[10px] transition group-hover:text-berry ${
                      isActive(l.href) ? "text-berry" : "text-ink/40"
                    }`}
                  >
                    {l.no}
                  </span>
                  <span className="relative">
                    {l.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-px bg-ink transition-all duration-300 group-hover:w-full ${
                        isActive(l.href) ? "w-full" : "w-0"
                      }`}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/#signup"
              className="hidden rounded-full bg-berry px-5 py-2 text-sm text-white transition hover:bg-pearl sm:inline-block"
            >
              開賣通知我
            </Link>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label="開啟選單"
              aria-expanded={open}
              className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
            >
              <span className={`h-px w-5 bg-ink transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`h-px w-5 bg-ink transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>

        {open && (
          <ul className="mt-4 border-t border-ink/10 md:hidden">
            {[...links, { no: "06", href: "/#signup", label: "開賣通知我" }].map((l) => (
              <li key={l.href} className="border-b border-ink/10 last:border-0">
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-3 py-3 font-serif text-lg"
                >
                  <span className="font-sans text-xs text-ink/40">{l.no}</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
