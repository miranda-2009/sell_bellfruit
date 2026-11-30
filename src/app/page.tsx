import Image from "next/image";
import Shop from "@/components/Shop";
import ScrollEffects from "@/components/ScrollEffects";
import HeroGreeting from "@/components/HeroGreeting";

const highlights = ["清脆多汁", "冬季限定", "屏東林邊", "當日採收", "冷藏宅配", "逐顆挑選"];

const stages = [
  {
    no: "I",
    title: "結果",
    month: "10–11 月",
    img: "/images/wax-7.jpg",
    text: "花謝之後，小小的青色幼果一串串掛在枝頭，果農開始疏果，只留下最有潛力的幾顆。",
  },
  {
    no: "II",
    title: "轉色",
    month: "12–1 月",
    img: "/images/wax-6.jpg",
    text: "冬天日夜溫差拉大，果實慢慢從白綠轉成粉紅，糖分也在這段時間一點一點累積。",
  },
  {
    no: "III",
    title: "採收",
    month: "1–4 月",
    img: "/images/wax-3.jpg",
    text: "顏色轉深、果臍飽滿時就是最好的時候。清晨採收，趁著涼爽直接裝箱出貨。",
  },
];

const faqs = [
  {
    q: "蓮霧收到後要怎麼保存？",
    a: "建議用報紙或塑膠袋包好放冰箱冷藏，可保存約 5–7 天。吃之前再用清水沖洗即可。",
  },
  {
    q: "什麼時候開賣？",
    a: "蓮霧產季大約是每年 12 月到隔年 4 月。目前還沒開賣，在上方留下資料，等待我們的好消息。",
  },
  {
    q: "可以指定到貨日期嗎？",
    a: "可以在備註中寫下希望的到貨日，我們會盡量安排，但遇到天候不佳可能會順延。",
  },
  {
    q: "收到有壓傷怎麼辦？",
    a: "請在到貨 24 小時內拍照傳給我們，確認後會補寄或退款。",
  },
];

export default function Home() {
  return (
    <>
      <ScrollEffects />

      <main>
        {/* ───────── Hero ───────── */}
        <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-10 pb-16 sm:px-8 sm:pt-14 lg:grid-cols-12 lg:gap-16 lg:pt-20 lg:pb-20">
          {/* 背景超大字（視差：移動最慢，看起來最遠） */}
          <div aria-hidden className="pointer-events-none absolute inset-0 select-none">
            <span
              data-parallax="140"
              className="absolute -top-10 -left-6 block font-serif text-[70vw] leading-none font-black text-berry/[0.045] sm:text-[52vw] lg:-left-20 lg:text-[36rem]"
            >
              蓮
            </span>
          </div>

          <div data-parallax="40" data-parallax-min="1024" className="relative lg:col-span-6">
            <HeroGreeting />
            <p className="mb-6 flex items-center gap-3 text-[11px] tracking-[0.3em] text-ink/60 sm:mb-8">
              <span className="h-px w-10 bg-ink/40" />
              2026–27 產季・即將開賣
            </p>
            <h1 className="font-serif text-[clamp(2.25rem,8.5vw,4.25rem)] leading-[1.1] font-black tracking-tight">
              <span className="block whitespace-nowrap">一口一口，</span>
              <span className="block whitespace-nowrap">
                清脆的<span className="text-berry">冬天</span>。
              </span>
            </h1>
            <p className="mt-6 max-w-md text-[15px] leading-loose text-ink/70 sm:mt-8 sm:text-base">
              來自屏東林邊的黑珍珠蓮霧。海風、陽光和冬天的溫差，
              讓每一顆都紅得發亮、咬下去滿口清甜。
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 sm:mt-10">
              <a
                href="#signup"
                className="group inline-flex items-center gap-3 rounded-full bg-berry px-7 py-3.5 text-sm text-white transition hover:bg-pearl"
              >
                開賣通知我
                <span className="transition group-hover:translate-x-1">→</span>
              </a>
              <a href="#shop" className="border-b border-ink/30 pb-1 text-sm transition hover:border-ink">
                看看有哪些箱
              </a>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-ink/15 pt-6 sm:mt-14">
              {[
                ["產季", "12–4 月"],
                ["產地", "屏東林邊"],
                ["出貨", "每週一、四"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs text-ink/50">{k}</dt>
                  <dd className="mt-1 font-serif text-base font-bold sm:text-lg">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-3xl sm:aspect-[16/10] lg:aspect-square lg:rounded-[2rem]">
              {/* 框內照片：比框高 24%，捲動時在框裡慢慢移動 */}
              <div data-parallax="8%" className="absolute inset-x-0 -inset-y-[12%]">
                <Image
                  src="/images/wax-apple.jpg"
                  alt="樹上紅亮飽滿的蓮霧"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  loading="eager"
                  fetchPriority="high"
                  className="object-cover"
                />
              </div>
            </div>
            {/* 浮動玻璃卡：往反方向移動，像浮在照片前面 */}
            <div
              data-parallax="-50"
              className="glass absolute -bottom-6 left-4 w-52 rounded-2xl p-4 sm:w-64 sm:p-5 lg:-left-8"
            >
              <p className="text-[10px] tracking-[0.3em] text-ink/50">FROM</p>
              <p className="mt-1 font-serif text-2xl font-bold text-berry sm:text-3xl">
                <span className="text-sm">NT$</span> 600
              </p>
              <p className="mt-1 text-xs text-ink/60">家庭分享箱・3 台斤</p>
            </div>
            <div data-parallax="-25" className="glass absolute top-4 right-4 rounded-full px-4 py-2 text-xs">
              <span className="text-berry">●</span> 採收當日出貨
            </div>
          </div>
        </section>

        {/* 跑馬燈 */}
        <div className="mt-6 overflow-hidden border-y border-ink/15 py-4 sm:py-5 lg:mt-0">
          <div className="marquee flex w-max gap-12 font-serif text-xl text-ink/70 sm:text-2xl">
            {[...highlights, ...highlights, ...highlights, ...highlights].map((h, i) => (
              <span key={i} className="flex items-center gap-12">
                {h}
                <span className="text-berry">✦</span>
              </span>
            ))}
          </div>
        </div>

        <Shop />

        {/* ───────── 果園 ───────── */}
        <section id="farm" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-8 sm:py-24">
          <div className="mb-10 grid gap-6 sm:mb-14 md:grid-cols-12 md:items-end">
            <div data-reveal className="md:col-span-7">
              <p className="mb-4 text-[11px] tracking-[0.3em] text-ink/50">02 / FARM</p>
              <h2 className="font-serif text-3xl leading-snug font-bold sm:text-4xl lg:text-5xl">
                從一串青果，
                <br />
                到一箱紅寶石。
              </h2>
            </div>
            <p data-reveal data-reveal-delay="150" className="text-sm leading-loose text-ink/60 md:col-span-5">
              蓮霧是很需要耐心的水果。從結果到採收要經過好幾個月，
              每一個階段都靠果農在園子裡一顆一顆照顧。
            </p>
          </div>

          {/* 手機：左右滑動；平板以上：三欄 */}
          <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:gap-8">
            {stages.map((s, i) => (
              <article
                key={s.no}
                // 電腦版：三欄用不同速度移動，形成錯落的層次
                data-parallax={["30", "-50", "60"][i]}
                data-parallax-min="1024"
                className={`w-[80%] shrink-0 snap-start sm:w-[55%] md:w-auto ${i === 1 ? "lg:mt-16" : ""}`}
              >
                <div data-reveal data-reveal-delay={String(i * 120)}>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                    <div data-parallax="7%" className="absolute inset-x-0 -inset-y-[10%]">
                      <Image
                        src={s.img}
                        alt={`蓮霧${s.title}階段`}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <span className="glass absolute top-4 left-4 rounded-full px-3 py-1 font-serif text-sm">
                      {s.no}
                    </span>
                  </div>
                  <div className="mt-5 flex items-baseline justify-between border-b border-ink/15 pb-3">
                    <h3 className="font-serif text-2xl font-bold">{s.title}</h3>
                    <span className="text-xs text-ink/50">{s.month}</span>
                  </div>
                  <p className="mt-3 text-sm leading-loose text-ink/70">{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ───────── 照片牆 ───────── */}
        <section className="mx-auto grid max-w-7xl gap-4 px-4 pb-16 sm:px-8 sm:pb-24 md:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl md:col-span-7 md:aspect-auto md:min-h-[360px]">
            <div data-parallax="8%" className="absolute inset-x-0 -inset-y-[12%]">
              <Image src="/images/wax-4.jpg" alt="一籃剛採收的蓮霧" fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4 md:col-span-5">
            <div data-reveal data-reveal-delay="100" className="glass rounded-2xl p-6 sm:p-8">
              <p className="font-serif text-xl leading-relaxed lg:text-2xl">
                「好的蓮霧，
                <br />
                咬下去會有清脆的聲音。」
              </p>
              <p className="mt-4 text-xs text-ink/50">— 果園主人</p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <div data-parallax="-8%" className="absolute inset-x-0 -inset-y-[12%]">
                <Image src="/images/wax-2.jpg" alt="一顆紅色蓮霧" fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* ───────── FAQ ───────── */}
        <section id="faq" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-8 sm:px-8">
          <div className="grid gap-8 md:grid-cols-12 md:gap-12">
            <div data-reveal className="md:col-span-4">
              <p className="mb-4 text-[11px] tracking-[0.3em] text-ink/50">04 / FAQ</p>
              <h2 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">常見問題</h2>
            </div>
            <div className="md:col-span-8">
              {faqs.map((f, i) => (
                <details
                  key={f.q}
                  data-reveal
                  data-reveal-delay={String(i * 80)}
                  className="group border-t border-ink/15 py-6 last:border-b"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-base font-bold sm:text-lg">
                    {f.q}
                    <span className="text-2xl font-normal text-berry transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 text-sm leading-loose text-ink/70">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
