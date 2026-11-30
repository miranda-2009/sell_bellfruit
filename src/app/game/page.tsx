import type { Metadata } from "next";
import CatchGame from "@/components/CatchGame";

export const metadata: Metadata = {
  title: "接蓮霧小遊戲",
  description: "15 秒內移動竹籃接住掉下來的蓮霧，看你能拿幾分！",
};

export default function GamePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-8 sm:pt-16">
      <header className="mb-8 text-center sm:mb-12">
        <p className="flex items-center justify-center gap-3 text-[11px] tracking-[0.3em] text-ink/60">
          <span className="h-px w-10 bg-ink/40" />
          MINI GAME・小遊戲
          <span className="h-px w-10 bg-ink/40" />
        </p>
        <h1 className="mt-5 font-serif text-[clamp(2.25rem,7vw,4rem)] leading-tight font-black">
          接住冬天的<span className="text-berry">紅</span>。
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-loose text-ink/60">
          15 秒，接越多蓮霧分數越高。小心那些壞掉的！
        </p>
      </header>

      <CatchGame />
    </main>
  );
}
