import Image from "next/image";
import Link from "next/link";
import { formatDate, type Post } from "@/content/posts";

/** 文章卡片：列表頁與文章頁底部「延伸閱讀」共用 */
export default function PostCard({ post, delay = 0 }: { post: Post; delay?: number }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      data-reveal
      data-reveal-delay={String(delay)}
      className="group block"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        <div data-parallax="6%" className="absolute inset-x-0 -inset-y-[10%]">
          <Image
            src={post.cover}
            alt={post.coverAlt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        </div>
        <span className="glass absolute top-4 left-4 rounded-full px-3 py-1 text-xs">{post.category}</span>
      </div>
      <div className="mt-5 flex items-center gap-3 text-xs text-ink/50">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span className="h-px w-6 bg-ink/20" />
        <span>閱讀 {post.readMinutes} 分鐘</span>
      </div>
      <h3 className="mt-3 font-serif text-xl leading-snug font-bold transition group-hover:text-berry sm:text-2xl">
        {post.title}
      </h3>
      <p className="mt-3 line-clamp-2 text-sm leading-loose text-ink/65">{post.excerpt}</p>
    </Link>
  );
}
