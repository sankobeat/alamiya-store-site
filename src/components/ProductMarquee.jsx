import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { ProductCard } from "./ui";
import { IconArrowLeft, IconArrowRight } from "./Icons";

/**
 * Auto-moving product ticker.
 * The track scrolls continuously (CSS keyframes on a duplicated list so the
 * loop is seamless). Arrows flip the direction; hovering pauses it.
 */
export default function ProductMarquee({ products = [], reverse = false }) {
  const { isRTL } = useLanguage();
  const [dir, setDir] = useState(reverse ? -1 : 1);
  const [paused, setPaused] = useState(false);

  if (products.length === 0) return null;

  // duplicate so translateX(-50%) loops seamlessly
  const loop = [...products, ...products];

  const GoLeft = isRTL ? IconArrowRight : IconArrowLeft;
  const GoRight = isRTL ? IconArrowLeft : IconArrowRight;

  return (
    <div className="relative">
      {/* controls */}
      <div className="mb-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setDir(-1)}
          className={
            "grid h-10 w-10 place-items-center border-2 border-ink-900 transition-colors " +
            (dir === -1 ? "bg-ink-900 text-paper" : "bg-white text-ink-900 hover:bg-electric-400")
          }
          aria-label="Move left"
        >
          <GoLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => setDir(1)}
          className={
            "grid h-10 w-10 place-items-center border-2 border-ink-900 transition-colors " +
            (dir === 1 ? "bg-ink-900 text-paper" : "bg-white text-ink-900 hover:bg-electric-400")
          }
          aria-label="Move right"
        >
          <GoRight className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="border-2 border-ink-900 bg-white px-3 py-2 text-[0.66rem] font-black uppercase tracking-widest text-ink-900 hover:bg-electric-400"
        >
          {paused ? "▶" : "❙❙"}
        </button>
      </div>

      <div className="ticker-viewport">
        <div
          className={
            "ticker-track " +
            (dir === -1 ? "reverse " : "") +
            (paused ? "paused " : "")
          }
        >
          {loop.map((p, i) => (
            <div key={p.id + "-" + i} className="w-[210px] sm:w-[240px]">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}