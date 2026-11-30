import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:py-32">
      <span
        aria-hidden
        className="pointer-events-none absolute top-6 font-serif text-[11rem] leading-none font-black text-berry/[0.06] sm:text-[16rem]"
      >
        404
      </span>
      <p className="relative text-[11px] tracking-[0.3em] text-ink/50">PAGE NOT FOUND</p>
      <h1 className="relative mt-6 font-serif text-4xl font-black sm:text-5xl">這顆蓮霧找不到了。</h1>
      <p className="relative mt-6 text-sm leading-loose text-ink/65">
        你要找的頁面可能已經移除，或是網址打錯了。
      </p>
      <div className="relative mt-10 flex flex-wrap justify-center gap-4">
        <Link href="/" className="rounded-full bg-berry px-7 py-3 text-sm text-white transition hover:bg-pearl">
          回到首頁
        </Link>
        <Link href="/blog" className="rounded-full border border-ink/20 px-7 py-3 text-sm transition hover:border-berry hover:text-berry">
          看看文章
        </Link>
      </div>
    </main>
  );
}
