import { useRef } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { ProductCard } from "./ui";
import { IconArrowLeft, IconArrowRight } from "./Icons";

export default function ProductCarousel({ products = [] }) {
  const { isRTL } = useLanguage();
  const trackRef = useRef(null);

  const scrollBy = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.8, 520);
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  const Prev = isRTL ? IconArrowRight : IconArrowLeft;
  const Next = isRTL ? IconArrowLeft : IconArrowRight;

  if (products.length === 0) return null;

  return (
    <div className="relative">
      <div className="mb-4 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
          aria-label="Previous"
        >
          <Prev className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollBy(1)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
          aria-label="Next"
        >
          <Next className="h-5 w-5" />
        </button>
      </div>

      <div ref={trackRef} className="carousel-track no-scrollbar">
        {products.map((p) => (
          <div key={p.id} className="w-[240px] sm:w-[260px]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}