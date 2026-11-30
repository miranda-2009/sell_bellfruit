import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScrollEffects from "@/components/ScrollEffects";
import PostCard from "@/components/PostCard";
import { formatDate, posts } from "@/content/posts";

export const metadata: Metadata = {
  title: "蓮霧小學堂",
  description: "關於蓮霧的挑選、保存與果園故事。",
};

export default function BlogPage() {
  // 依日期由新到舊排序，最新一篇放大當精選
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const [featured, ...rest] = sorted;

  return (
    <>
      <ScrollEffects />

      <main className="mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-8 sm:pt-20">
        {/* 標題 */}
        <header className="grid gap-6 border-b border-ink/15 pb-10 sm:pb-14 lg:grid-cols-12 lg:items-end">
          <div data-reveal className="lg:col-span-8">
            <p className="mb-6 flex items-center gap-3 text-[11px] tracking-[0.3em] text-ink/60">
              <span className="h-px w-10 bg-ink/40" />
              JOURNAL・蓮霧小學堂
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,8vw,5rem)] leading-[1.1] font-black tracking-tight">
              <span className="block">關於蓮霧，</span>
              <span className="block">
                慢慢說給你<span className="text-berry">聽</span>。
              </span>
            </h1>
          </div>
          <p
            data-reveal
            data-reveal-delay="150"
            className="max-w-sm text-sm leading-loose text-ink/60 lg:col-span-4 lg:justify-self-end"
          >
            怎麼挑、怎麼放、怎麼長大——
            把我們在果園裡學到的事，一篇一篇寫下來。
          </p>
        </header>

        {/* 精選文章 */}
        <Link
          href={`/blog/${featured.slug}`}
          className="group mt-10 grid gap-6 sm:mt-14 lg:grid-cols-12 lg:items-center lg:gap-12"
        >
          <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:col-span-7 lg:aspect-[16/11]">
            <div data-parallax="8%" className="absolute inset-x-0 -inset-y-[12%]">
              <Image
                src={featured.cover}
                alt={featured.coverAlt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                loading="eager"
                fetchPriority="high"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <span className="glass absolute top-4 left-4 rounded-full px-3 py-1 text-xs">最新文章</span>
          </div>
          <div data-reveal data-reveal-delay="150" className="lg:col-span-5">
            <div className="flex items-center gap-3 text-xs text-ink/50">
              <span className="text-berry">{featured.category}</span>
              <span className="h-px w-6 bg-ink/20" />
              <time dateTime={featured.date}>{formatDate(featured.date)}</time>
              <span className="h-px w-6 bg-ink/20" />
              <span>閱讀 {featured.readMinutes} 分鐘</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl leading-snug font-bold transition group-hover:text-berry sm:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-5 text-[15px] leading-loose text-ink/70">{featured.excerpt}</p>
            <span className="mt-8 inline-flex items-center gap-3 border-b border-ink/30 pb-1 text-sm transition group-hover:border-berry group-hover:text-berry">
              閱讀全文
              <span className="transition group-hover:translate-x-1">→</span>
            </span>
          </div>
        </Link>

        {/* 其他文章 */}
        <section className="mt-16 border-t border-ink/15 pt-12 sm:mt-24 sm:pt-16">
          <p data-reveal className="mb-10 text-[11px] tracking-[0.3em] text-ink/50">
            MORE STORIES・更多文章
          </p>
          <div className="grid gap-12 md:grid-cols-2 md:gap-8 lg:gap-12">
            {rest.map((post, i) => (
              <PostCard key={post.slug} post={post} delay={i * 120} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
