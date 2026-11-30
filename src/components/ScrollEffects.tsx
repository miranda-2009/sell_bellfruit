"use client";

import { useEffect } from "react";

/**
 * 全站滾動效果（只需在頁面放一次）
 *
 * 1. 視差：在元素加上 data-parallax
 *    - data-parallax="60"   → 元素依捲動位置上下位移最多 ±60px
 *    - data-parallax="8%"   → 位移最多 ±8%（相對自身高度，適合「框內照片」）
 *    - 負數代表往反方向移動（看起來比較靠近使用者）
 *    - data-parallax-min="1024" → 螢幕寬度 ≥ 1024px 才啟用
 *
 * 2. 淡入：在元素加上 data-reveal，進入畫面時由下往上淡入
 *    - data-reveal-delay="150" → 延遲 150ms（做出依序出現的效果）
 *
 * 使用者若在系統設定「減少動態效果」，全部停用。
 */
export default function ScrollEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;

    // ── 淡入 ──
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    revealEls.forEach((el) => {
      const delay = el.dataset.revealDelay;
      if (delay) el.style.transitionDelay = `${delay}ms`;
    });
    root.classList.add("reveal-ready");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    revealEls.forEach((el) => io.observe(el));

    // ── 視差 ──
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]")).map((el) => {
      const raw = el.dataset.parallax ?? "0";
      return {
        el,
        amount: parseFloat(raw),
        unit: raw.endsWith("%") ? "%" : "px",
        min: Number(el.dataset.parallaxMin ?? 0),
      };
    });

    let ticking = false;

    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      for (const { el, amount, unit, min } of layers) {
        if (vw < min) {
          el.style.transform = "";
          continue;
        }
        // 以「父層」位置計算，避免元素自己位移後又影響計算結果
        const box = (el.parentElement ?? el).getBoundingClientRect();
        if (box.bottom < -200 || box.top > vh + 200) continue; // 畫面外不計算

        // progress：元素中心在畫面正中 = 0，在畫面底部 ≈ 1，在畫面頂部 ≈ -1
        const center = box.top + box.height / 2;
        const progress = Math.max(-1, Math.min(1, (center - vh / 2) / (vh / 2 + box.height / 2)));
        el.style.transform = `translate3d(0, ${(progress * amount).toFixed(2)}${unit}, 0)`;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      root.classList.remove("reveal-ready");
      layers.forEach(({ el }) => (el.style.transform = ""));
    };
  }, []);

  return null;
}
