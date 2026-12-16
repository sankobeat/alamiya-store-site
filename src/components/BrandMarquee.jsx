import { useState } from "react";
import { brands } from "../data/catalog";

/* Real brand logo via Clearbit; gracefully falls back to the brand wordmark. */
function BrandLogo({ brand }) {
  const [failed, setFailed] = useState(false);
  const src = `https://logo.clearbit.com/${brand.domain}?size=256`;

  return (
    <span className="inline-flex h-16 min-w-[150px] items-center justify-center rounded-xl border border-slate-200 bg-white px-6 shadow-sm">
      {failed ? (
        <span className="font-heading text-base font-bold text-slate-400">{brand.name}</span>
      ) : (
        <img
          src={src}
          alt={brand.name}
          loading="lazy"
          className="max-h-9 max-w-[120px] object-contain"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}

export default function BrandMarquee({ title }) {
  /* duplicated once so the -50% translate loops seamlessly */
  const loop = [...brands, ...brands];

  return (
    <section className="border-y border-slate-200 bg-white py-12">
      <div className="container-page">
        {title && (
          <p className="mb-7 text-center text-xs font-bold uppercase tracking-widest text-slate-400">
            {title}
          </p>
        )}

        <div className="marquee-mask">
          <div className="marquee gap-4">
            {loop.map((b, i) => (
              <BrandLogo key={b.slug + i} brand={b} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}