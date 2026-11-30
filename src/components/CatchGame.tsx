"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/* ─────────────── 遊戲設定 ─────────────── */
const DURATION = 15; // 遊戲秒數

const FRUITS = {
  normal: { points: 1, weight: 70, body: ["#f06a7d", "#c8283f", "#8f1428"], label: "紅蓮霧" },
  pearl: { points: 3, weight: 15, body: ["#9b3a4c", "#5a1220", "#2e0610"], label: "黑珍珠" },
  rotten: { points: -2, weight: 15, body: ["#b8a46a", "#7d6a35", "#4d3f1c"], label: "壞掉的" },
} as const;
type Kind = keyof typeof FRUITS;

type Fruit = { x: number; y: number; r: number; vy: number; rot: number; spin: number; kind: Kind };
type Pop = { x: number; y: number; text: string; color: string; life: number };
type Phase = "ready" | "countdown" | "playing" | "over";

/* ─────────────── 最高分（存在瀏覽器） ─────────────── */
const BEST_KEY = "wax-catch-best";
const BEST_EVENT = "wax-catch-best-change";
const readBest = () => {
  try {
    return Number(localStorage.getItem(BEST_KEY) ?? 0);
  } catch {
    return 0;
  }
};
const subscribeBest = (cb: () => void) => {
  window.addEventListener(BEST_EVENT, cb);
  return () => window.removeEventListener(BEST_EVENT, cb);
};
const saveBest = (score: number) => {
  try {
    localStorage.setItem(BEST_KEY, String(score));
  } catch {}
  window.dispatchEvent(new Event(BEST_EVENT));
};

/* ─────────────── 繪圖 ─────────────── */
function pickKind(): Kind {
  let n = Math.random() * 100;
  for (const kind of Object.keys(FRUITS) as Kind[]) {
    n -= FRUITS[kind].weight;
    if (n < 0) return kind;
  }
  return "normal";
}

// 蓮霧：上窄下寬的鐘形，底部有四瓣果臍
function drawFruit(ctx: CanvasRenderingContext2D, f: Fruit) {
  const { r } = f;
  const [light, mid, dark] = FRUITS[f.kind].body;
  ctx.save();
  ctx.translate(f.x, f.y);
  ctx.rotate(f.rot);

  ctx.beginPath();
  ctx.moveTo(-0.42 * r, -0.92 * r);
  ctx.bezierCurveTo(-1.0 * r, -0.45 * r, -1.12 * r, 0.55 * r, -0.72 * r, 0.9 * r);
  ctx.quadraticCurveTo(-0.38 * r, 1.12 * r, 0, 0.86 * r);
  ctx.quadraticCurveTo(0.38 * r, 1.12 * r, 0.72 * r, 0.9 * r);
  ctx.bezierCurveTo(1.12 * r, 0.55 * r, 1.0 * r, -0.45 * r, 0.42 * r, -0.92 * r);
  ctx.quadraticCurveTo(0, -1.06 * r, -0.42 * r, -0.92 * r);
  const g = ctx.createRadialGradient(-0.35 * r, -0.3 * r, r * 0.1, 0, 0.1 * r, r * 1.2);
  g.addColorStop(0, light);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, dark);
  ctx.fillStyle = g;
  ctx.fill();

  // 光澤
  ctx.beginPath();
  ctx.ellipse(-0.38 * r, -0.28 * r, 0.16 * r, 0.32 * r, -0.4, 0, Math.PI * 2);
  ctx.fillStyle = f.kind === "rotten" ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.45)";
  ctx.fill();

  // 壞掉的：褐色斑點
  if (f.kind === "rotten") {
    ctx.fillStyle = "rgba(60,40,15,0.55)";
    for (const [sx, sy, sr] of [[0.25, 0.1, 0.18], [-0.2, 0.45, 0.13], [0.45, 0.55, 0.1]]) {
      ctx.beginPath();
      ctx.arc(sx * r, sy * r, sr * r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 蒂頭
  ctx.strokeStyle = "#5b4a2a";
  ctx.lineWidth = Math.max(1.5, r * 0.09);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, -0.98 * r);
  ctx.lineTo(0.06 * r, -1.25 * r);
  ctx.stroke();
  ctx.restore();
}

// 竹籃
function drawBasket(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.save();
  ctx.translate(x, y);
  const top = w / 2;
  const bottom = w * 0.38;
  ctx.beginPath();
  ctx.moveTo(-top, 0);
  ctx.lineTo(top, 0);
  ctx.lineTo(bottom, h);
  ctx.lineTo(-bottom, h);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#d9b277");
  g.addColorStop(1, "#a97a3f");
  ctx.fillStyle = g;
  ctx.fill();

  // 編織紋
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = "rgba(110,72,30,0.35)";
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-w, (h * i) / 4);
    ctx.lineTo(w, (h * i) / 4);
    ctx.stroke();
  }
  for (let i = -6; i <= 6; i++) {
    ctx.beginPath();
    ctx.moveTo((i * w) / 10, 0);
    ctx.lineTo((i * w) / 10 * 0.76, h);
    ctx.stroke();
  }
  ctx.restore();

  // 籃口
  ctx.fillStyle = "#8a5d2a";
  ctx.beginPath();
  ctx.roundRect(-top - 4, -5, w + 8, 10, 5);
  ctx.fill();
  ctx.restore();
}

function drawBackground(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#fbf6ee");
  g.addColorStop(1, "#f1e3d8");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // 背景大字
  ctx.fillStyle = "rgba(184,38,60,0.05)";
  ctx.font = `900 ${Math.min(w, h) * 0.7}px "Noto Serif TC", serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("霧", w / 2, h * 0.48);
  // 地面
  ctx.fillStyle = "rgba(47,90,60,0.12)";
  ctx.fillRect(0, h - 14, w, 14);
}

/* ─────────────── 元件 ─────────────── */
export default function CatchGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const size = useRef({ w: 0, h: 0 });
  const targetX = useRef(0);
  const keys = useRef({ left: false, right: false });

  const [phase, setPhase] = useState<Phase>("ready");
  const [count, setCount] = useState(3);
  const [finalScore, setFinalScore] = useState(0);
  const [isNewBest, setIsNewBest] = useState(false);
  const best = useSyncExternalStore(subscribeBest, readBest, () => 0);

  // 畫布大小跟著容器走（支援高解析度螢幕）
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ro = new ResizeObserver(() => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      size.current = { w, h };
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const ctx = canvas.getContext("2d")!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!targetX.current) targetX.current = w / 2;
      // 非遊戲中：畫靜態畫面
      drawBackground(ctx, w, h);
      drawBasket(ctx, targetX.current, h - 14 - Math.max(36, w * 0.07), Math.max(90, w * 0.18), Math.max(36, w * 0.07));
    });
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  // 鍵盤：← → 移動
  useEffect(() => {
    const set = (e: KeyboardEvent, down: boolean) => {
      if (e.key === "ArrowLeft") keys.current.left = down;
      if (e.key === "ArrowRight") keys.current.right = down;
      if (phase === "playing" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) e.preventDefault();
    };
    const onDown = (e: KeyboardEvent) => set(e, true);
    const onUp = (e: KeyboardEvent) => set(e, false);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, [phase]);

  // 倒數 3、2、1
  useEffect(() => {
    if (phase !== "countdown") return;
    const t = setTimeout(() => {
      if (count <= 1) setPhase("playing");
      else setCount(count - 1);
    }, 700);
    return () => clearTimeout(t);
  }, [phase, count]);

  // 遊戲主迴圈
  useEffect(() => {
    if (phase !== "playing") return;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const fruits: Fruit[] = [];
    const pops: Pop[] = [];
    let score = 0;
    let elapsed = 0;
    let spawnTimer = 0;
    let basketX = targetX.current || size.current.w / 2;
    let last = performance.now();
    let raf = 0;

    const loop = (now: number) => {
      // 切到別的分頁時 rAF 會暫停；限制 dt 避免回來時一次跳很多
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;
      const { w, h } = size.current;
      const left = Math.max(0, DURATION - elapsed);
      const progress = elapsed / DURATION; // 0 → 1，越後面越難

      const bw = Math.max(90, w * 0.18);
      const bh = Math.max(36, w * 0.07);
      const by = h - 14 - bh;

      // 移動籃子
      const keySpeed = w * 1.4;
      if (keys.current.left) targetX.current -= keySpeed * dt;
      if (keys.current.right) targetX.current += keySpeed * dt;
      targetX.current = Math.max(bw / 2, Math.min(w - bw / 2, targetX.current));
      basketX += (targetX.current - basketX) * Math.min(1, dt * 18);

      // 產生蓮霧：越來越密
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnTimer = 0.75 - progress * 0.4;
        const r = Math.max(16, w * 0.032);
        const kind = pickKind();
        fruits.push({
          x: r + Math.random() * (w - r * 2),
          y: -r * 1.5,
          r,
          vy: h * (0.32 + progress * 0.38 + Math.random() * 0.12) * (kind === "pearl" ? 1.25 : 1),
          rot: (Math.random() - 0.5) * 0.6,
          spin: (Math.random() - 0.5) * 2,
          kind,
        });
      }

      // 更新蓮霧 + 判斷接住
      for (let i = fruits.length - 1; i >= 0; i--) {
        const f = fruits[i];
        f.y += f.vy * dt;
        f.rot += f.spin * dt;
        const caught = f.y + f.r * 0.8 >= by && f.y <= by + bh * 0.5 && Math.abs(f.x - basketX) < bw / 2;
        if (caught) {
          const { points } = FRUITS[f.kind];
          score = Math.max(0, score + points);
          pops.push({
            x: f.x,
            y: by - 10,
            text: points > 0 ? `+${points}` : `${points}`,
            color: points > 0 ? (f.kind === "pearl" ? "#5a1220" : "#b8263c") : "#7d6a35",
            life: 1,
          });
          fruits.splice(i, 1);
        } else if (f.y - f.r > h) {
          fruits.splice(i, 1);
        }
      }

      // 繪製
      drawBackground(ctx, w, h);
      for (const f of fruits) drawFruit(ctx, f);
      drawBasket(ctx, basketX, by, bw, bh);

      for (let i = pops.length - 1; i >= 0; i--) {
        const p = pops[i];
        p.life -= dt * 1.4;
        p.y -= 50 * dt;
        if (p.life <= 0) {
          pops.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.font = `900 ${Math.max(20, w * 0.04)}px "Noto Serif TC", serif`;
        ctx.textAlign = "center";
        ctx.fillText(p.text, p.x, p.y);
        ctx.globalAlpha = 1;
      }

      // 上方資訊：分數與剩餘時間
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillStyle = "#1f1a1a";
      ctx.font = `900 ${Math.max(22, w * 0.045)}px "Noto Serif TC", serif`;
      ctx.fillText(`${score} 分`, 18, 16);
      ctx.textAlign = "right";
      ctx.fillStyle = left <= 5 ? "#b8263c" : "#1f1a1a";
      ctx.fillText(`${left.toFixed(1)} 秒`, w - 18, 16);
      // 時間條
      ctx.fillStyle = "rgba(31,26,26,0.08)";
      ctx.fillRect(0, 0, w, 5);
      ctx.fillStyle = left <= 5 ? "#b8263c" : "#2f5a3c";
      ctx.fillRect(0, 0, w * (left / DURATION), 5);
      ctx.textBaseline = "alphabetic";

      if (left <= 0) {
        setFinalScore(score);
        const prevBest = readBest();
        setIsNewBest(score > prevBest);
        if (score > prevBest) saveBest(score);
        setPhase("over");
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const start = () => {
    setCount(3);
    setPhase("countdown");
    canvasRef.current?.focus();
  };

  // 滑鼠 / 手指移動籃子
  const onPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    targetX.current = e.clientX - rect.left;
  };

  const message =
    finalScore >= 25 ? "蓮霧大師！果農都想請你去幫忙了。" :
    finalScore >= 15 ? "手腳很俐落，籃子裝得滿滿的！" :
    finalScore >= 8 ? "不錯喔，再來一次會更好！" :
    "暖身完畢，再挑戰一次吧！";

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-ink/10 shadow-[0_30px_60px_-30px_rgba(31,26,26,0.35)] sm:aspect-[4/3]">
        <canvas
          ref={canvasRef}
          tabIndex={0}
          aria-label="接蓮霧遊戲畫面，用滑鼠、手指或左右方向鍵移動籃子"
          onPointerMove={onPointer}
          onPointerDown={onPointer}
          className="block h-full w-full touch-none outline-none select-none"
        />

        {/* 開始畫面 */}
        {phase === "ready" && (
          <div className="absolute inset-0 flex items-center justify-center bg-paper/60 p-6 backdrop-blur-sm">
            <div className="glass w-full max-w-sm rounded-3xl bg-paper/70 p-7 text-center">
              <p className="text-[11px] tracking-[0.3em] text-ink/50">MINI GAME</p>
              <h2 className="mt-3 font-serif text-3xl font-black">接蓮霧</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                移動竹籃接住掉下來的蓮霧，
                <br />
                {DURATION} 秒內看你能接幾分！
              </p>
              <ul className="mt-5 space-y-2 text-left text-sm">
                {(Object.keys(FRUITS) as Kind[]).map((k) => (
                  <li key={k} className="flex items-center justify-between rounded-xl bg-white/60 px-4 py-2">
                    <span className="flex items-center gap-2">
                      <span className="h-3.5 w-3.5 rounded-full" style={{ background: FRUITS[k].body[1] }} />
                      {FRUITS[k].label}
                    </span>
                    <span className={`font-serif font-bold ${FRUITS[k].points < 0 ? "text-ink/50" : "text-berry"}`}>
                      {FRUITS[k].points > 0 ? `+${FRUITS[k].points}` : FRUITS[k].points} 分
                    </span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={start}
                className="mt-6 w-full rounded-full bg-berry py-3.5 text-sm text-white transition hover:bg-pearl"
              >
                開始遊戲
              </button>
              <p className="mt-3 text-xs text-ink/50">
                滑鼠／手指拖曳，或用鍵盤 ← → 移動
                {best > 0 && <span className="block mt-1">你的最高分：{best} 分</span>}
              </p>
            </div>
          </div>
        )}

        {/* 倒數 */}
        {phase === "countdown" && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-paper/40">
            <span key={count} className="welcome-panel font-serif text-[8rem] leading-none font-black text-berry">
              {count}
            </span>
          </div>
        )}

        {/* 結算 */}
        {phase === "over" && (
          <div className="absolute inset-0 flex items-center justify-center bg-ink/40 p-6 backdrop-blur-sm">
            <div className="welcome-panel w-full max-w-sm rounded-3xl bg-paper p-8 text-center shadow-2xl">
              <p className="text-[11px] tracking-[0.3em] text-ink/50">TIME&apos;S UP</p>
              <p className="mt-4 font-serif text-7xl leading-none font-black text-berry">{finalScore}</p>
              <p className="mt-2 text-sm text-ink/60">分</p>
              {isNewBest && finalScore > 0 && (
                <p className="mt-4 inline-block rounded-full bg-berry px-4 py-1 text-xs text-white">新紀錄！</p>
              )}
              <p className="mt-4 text-sm leading-relaxed text-ink/70">{message}</p>
              <p className="mt-2 text-xs text-ink/45">最高分：{Math.max(best, finalScore)} 分</p>
              <button
                type="button"
                onClick={start}
                className="mt-6 w-full rounded-full bg-berry py-3.5 text-sm text-white transition hover:bg-pearl"
              >
                再玩一次
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
