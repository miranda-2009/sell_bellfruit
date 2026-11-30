import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollEffects from "@/components/ScrollEffects";
import PostCard from "@/components/PostCard";
import { formatDate, getPost, posts, type Block } from "@/content/posts";

// 建置時預先產生每篇文章；不存在的網址會由 notFound() 顯示 404
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

function Content({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-12 mb-4 font-serif text-2xl font-bold sm:text-[1.7rem]">{block.text}</h2>;
    case "p":
      return <p className="mt-5 text-[16px] leading-[2] text-ink/80 sm:text-[17px]">{block.text}</p>;
    case "list":
      return (
        <ul className="mt-5 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-[16px] leading-[1.9] text-ink/80 sm:text-[17px]">
              <span className="mt-[0.85em] h-1.5 w-1.5 shrink-0 rounded-full bg-berry" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="my-12 rounded-r-2xl border-l-4 border-berry bg-white/50 px-6 py-6 font-serif text-xl leading-relaxed shadow-[0_20px_40px_-24px_rgba(31,26,26,0.3)] sm:px-8 sm:text-2xl">
          {block.text}
        </blockquote>
      );
  }
}

export default async function PostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const others = posts.filter((p) => p.slug !== post.slug);

  return (
    <>
      <ScrollEffects />

      <main>
        <article>
          {/* 標題區 */}
          <header className="mx-auto max-w-4xl px-4 pt-10 sm:px-8 sm:pt-16">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-ink/60 transition hover:text-berry"
            >
              <span>←</span> 所有文章
            </Link>
            <div data-reveal className="mt-8 flex flex-wrap items-center gap-3 text-xs text-ink/50">
              <span className="rounded-full bg-berry px-3 py-1 text-white">{post.category}</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span className="h-px w-6 bg-ink/20" />
              <span>閱讀 {post.readMinutes} 分鐘</span>
            </div>
            <h1
              data-reveal
              data-reveal-delay="100"
              className="mt-6 font-serif text-[clamp(2rem,6vw,3.5rem)] leading-[1.25] font-black tracking-tight"
            >
              {post.title}
            </h1>
            <p data-reveal data-reveal-delay="200" className="mt-6 text-base leading-loose text-ink/65 sm:text-lg">
              {post.excerpt}
            </p>
          </header>

          {/* 封面 */}
          <div className="mx-auto mt-10 max-w-6xl px-4 sm:mt-14 sm:px-8">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-[16/8]">
              <div data-parallax="10%" className="absolute inset-x-0 -inset-y-[15%]">
                <Image
                  src={post.cover}
                  alt={post.coverAlt}
                  fill
                  sizes="(min-width: 1152px) 1152px, 100vw"
                  loading="eager"
                  fetchPriority="high"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* 內文 */}
          <div className="mx-auto max-w-2xl px-4 pt-6 pb-16 sm:px-8 sm:pt-10">
            {post.body.map((block, i) => (
              <Content key={i} block={block} />
            ))}

            {/* 登記 CTA */}
            <aside className="relative mt-16 overflow-hidden rounded-3xl bg-pearl px-6 py-10 text-paper sm:px-10">
              <span
                aria-hidden
                className="pointer-events-none absolute -right-6 -bottom-16 font-serif text-[12rem] leading-none font-black text-paper/[0.07]"
              >
                霧
              </span>
              <p className="relative text-[11px] tracking-[0.3em] text-paper/60">EARLY ACCESS</p>
              <p className="relative mt-3 font-serif text-2xl leading-snug font-bold sm:text-3xl">
                想在產季第一時間吃到？
              </p>
              <p className="relative mt-3 text-sm leading-loose text-paper/75">
                留下資料，等待我們的好消息。
              </p>
              <Link
                href="/#signup"
                className="relative mt-6 inline-flex items-center gap-3 rounded-full bg-paper px-6 py-3 text-sm text-pearl transition hover:bg-white"
              >
                開賣通知我 <span>→</span>
              </Link>
            </aside>
          </div>
        </article>

        {/* 延伸閱讀 */}
        <section className="mx-auto max-w-7xl border-t border-ink/15 px-4 pt-12 sm:px-8 sm:pt-16">
          <div className="mb-10 flex items-end justify-between gap-4">
            <p className="font-serif text-2xl font-bold sm:text-3xl">延伸閱讀</p>
            <Link href="/blog" className="border-b border-ink/30 pb-1 text-sm transition hover:border-berry hover:text-berry">
              所有文章
            </Link>
          </div>
          <div className="grid gap-12 md:grid-cols-2 md:gap-8 lg:gap-12">
            {others.map((p, i) => (
              <PostCard key={p.slug} post={p} delay={i * 120} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
