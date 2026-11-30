"use client";

import Image from "next/image";
import { useState } from "react";
import { useVisitorName } from "@/lib/visitor";

const products = [
  {
    id: "家庭分享箱",
    spec: "3 台斤・約 12–15 顆",
    price: 600,
    img: "/images/wax-3.jpg",
    note: "自己吃最划算，外觀小瑕疵不影響口感",
  },
  {
    id: "精選禮盒",
    spec: "5 台斤・約 16–20 顆",
    price: 880,
    img: "/images/wax-2.jpg",
    note: "逐顆挑選、單顆網套，送禮體面",
    tag: "人氣",
  },
  {
    id: "黑珍珠大果",
    spec: "6 台斤・約 12–14 顆大果",
    price: 1280,
    img: "/images/wax-5.jpg",
    note: "限量特大果，顏色深、果肉最脆",
    tag: "限量",
  },
];

const interests = [...products.map((p) => p.id), "都有興趣"];


const inputClass =
  "w-full rounded-xl border border-ink/15 bg-white/60 px-4 py-3 text-sm outline-none focus:border-berry";

// Email 格式：名稱@網域.後綴，中間不能有空白（與 /api/waitlist 的檢查規則相同）
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const validateEmail = (value: string) => {
  const v = value.trim();
  if (!v) return "請輸入 Email";
  if (!EMAIL_RE.test(v)) return "Email 格式不正確，例如：you@example.com";
  return "";
};

export default function Shop() {
  const [interest, setInterest] = useState("都有興趣");
  const [email, setEmail] = useState("");
  // 稱呼欄：使用者還沒動過時，自動帶入歡迎視窗填的稱呼
  const visitorName = useVisitorName();
  const [nameInput, setName] = useState<string | null>(null);
  const name = nameInput ?? visitorName ?? "";
  const [done, setDone] = useState(false);
  const [emailError, setEmailError] = useState("");

  // 目前先不儲存資料，只顯示「請等待好消息」
  // （之後要真的收集 Email，改成呼叫 /api/waitlist 即可，API 已經寫好）
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateEmail(email);
    if (error) {
      setEmailError(error);
      document.getElementById("wl-email")?.focus();
      return;
    }
    setDone(true);
  };

  return (
    <>
      {/* ───────── 商品預覽 ───────── */}
      <section id="shop" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-8 sm:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-14 lg:flex-row lg:items-end lg:gap-6">
          <div data-reveal>
            <p className="mb-4 text-[11px] tracking-[0.3em] text-ink/50">01 / SHOP</p>
            <h2 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">選一箱，冬天的紅。</h2>
          </div>
          <p data-reveal data-reveal-delay="150" className="max-w-sm text-sm leading-loose text-ink/60">
            今年產季即將開始，以下是預計推出的品項。
            看到喜歡的，點一下就能幫你登記開賣通知。
          </p>
        </div>

        {/* 手機：一欄；平板：兩欄（最後一張橫跨）；電腦：三欄 */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {products.map((p, i) => {
            const active = p.id === interest;
            const isLast = i === products.length - 1;
            return (
              <a
                key={p.id}
                href="#signup"
                onClick={() => setInterest(p.id)}
                data-reveal
                data-reveal-delay={String(i * 120)}
                className={`group relative block overflow-hidden rounded-2xl text-left transition ${
                  active ? "ring-2 ring-berry ring-offset-4 ring-offset-paper" : ""
                } ${isLast ? "sm:col-span-2 lg:col-span-1" : ""}`}
              >
                <div
                  className={`relative aspect-square ${
                    isLast ? "sm:aspect-[2/1] lg:aspect-[4/5]" : "sm:aspect-[4/5]"
                  }`}
                >
                  <div data-parallax="6%" className="absolute inset-x-0 -inset-y-[10%]">
                    <Image
                      src={p.img}
                      alt={p.id}
                      fill
                      sizes={isLast ? "(min-width: 1024px) 33vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  {p.tag && (
                    <span className="glass absolute top-4 left-4 rounded-full px-3 py-1 text-xs">
                      {p.tag}
                    </span>
                  )}
                </div>
                <div className={`glass absolute inset-x-3 bottom-3 rounded-xl p-4 sm:inset-x-4 sm:bottom-4 sm:p-5 ${isLast ? "sm:right-auto sm:w-80 lg:right-4 lg:w-auto" : ""}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h3 className="font-serif text-lg font-bold whitespace-nowrap sm:text-xl">{p.id}</h3>
                    <p className="font-serif text-lg font-bold whitespace-nowrap text-berry sm:text-xl">
                      <span className="mr-1 font-sans text-[10px] font-normal text-ink/50">預計售價</span>
                      <span className="text-xs">NT$</span> {p.price.toLocaleString()}
                    </p>
                  </div>
                  <p className="mt-1 text-xs text-ink/60">{p.spec}</p>
                  <p className="mt-2 text-sm text-ink/75 sm:mt-3">{p.note}</p>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* ───────── 搶先登記 ───────── */}
      <section id="signup" className="scroll-mt-24 px-4 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-pearl text-paper">
          {/* 背景照片：比框高 30%，捲動時緩慢位移 */}
          <div data-parallax="10%" className="absolute inset-x-0 -inset-y-[15%]">
            <Image
              src="/images/wax-5.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-30"
            />
          </div>
          <div className="relative grid gap-8 px-4 py-10 sm:gap-10 sm:px-10 sm:py-14 lg:grid-cols-2 lg:items-center lg:px-12 lg:py-20">
            <div data-reveal>
              <p className="mb-4 text-[11px] tracking-[0.3em] text-paper/60">03 / EARLY ACCESS</p>
              <h2 className="font-serif text-3xl leading-snug font-bold sm:text-4xl lg:text-5xl">
                還沒開賣，
                <br />
                先把第一箱留給你。
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-paper/80 sm:mt-8">
                <li>— 留下資料，等待我們的好消息</li>
              </ul>
            </div>

            <form onSubmit={submit} noValidate className="glass rounded-2xl p-5 text-ink sm:p-8">
              {done ? (
                <div className="py-10 text-center" role="status">
                  <p className="font-serif text-3xl font-bold">
                    {name ? `謝謝你，${name}！` : "謝謝你！"}
                  </p>
                  <p className="mt-4 text-sm leading-loose text-ink/70">
                    今年的蓮霧正在慢慢變紅，
                    <br />
                    請等待我們的好消息！
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDone(false);
                      setEmail("");
                      setName("");
                    }}
                    className="mt-6 border-b border-ink/40 pb-1 text-sm"
                  >
                    幫朋友登記
                  </button>
                </div>
              ) : (
                <>
                  <p className="font-serif text-xl font-bold sm:text-2xl">開賣通知我</p>
                  <p className="mt-1 text-xs text-ink/60">留下資料，等待我們的好消息。</p>

                  <label htmlFor="wl-email" className="mt-6 block text-xs text-ink/60">
                    Email <span className="text-berry">*</span>
                  </label>
                  <input
                    id="wl-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(""); // 開始修改就先清掉錯誤
                    }}
                    onBlur={() => email && setEmailError(validateEmail(email))}
                    placeholder="you@example.com"
                    aria-invalid={emailError ? true : undefined}
                    aria-describedby={emailError ? "wl-email-error" : undefined}
                    className={`mt-2 ${inputClass} ${emailError ? "border-berry bg-berry/5" : ""}`}
                  />
                  {emailError && (
                    <p id="wl-email-error" role="alert" className="mt-2 text-xs text-berry">
                      {emailError}
                    </p>
                  )}

                  <label htmlFor="wl-name" className="mt-4 block text-xs text-ink/60">
                    怎麼稱呼你（選填）
                  </label>
                  <input
                    id="wl-name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="王小姐"
                    className={`mt-2 ${inputClass}`}
                  />

                  <p className="mt-4 text-xs text-ink/60">對哪一箱有興趣？</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {interests.map((it) => (
                      <button
                        key={it}
                        type="button"
                        onClick={() => setInterest(it)}
                        aria-pressed={interest === it}
                        className={`rounded-full border px-4 py-2 text-xs transition ${
                          interest === it
                            ? "border-berry bg-berry text-white"
                            : "border-ink/15 bg-white/60 hover:border-berry"
                        }`}
                      >
                        {it}
                      </button>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="mt-6 w-full rounded-full bg-berry py-3.5 text-sm text-white transition hover:bg-pearl"
                  >
                    登記開賣通知
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
