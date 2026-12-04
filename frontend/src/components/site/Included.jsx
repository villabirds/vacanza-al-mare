import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { useLang } from "@/i18n";

export const Included = () => {
  const { t } = useLang();
  return (
  <section id="incluso" className="bg-sand text-ink py-24 md:py-36" data-testid="included-section">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal>
        <p className="lbl text-lawn font-bold mb-4">{t.included.eyebrow}</p>
        <h2 className="disp" style={{ fontSize: "clamp(44px,6.5vw,110px)" }} data-testid="included-title">{t.included.title}</h2>
        <p className="mt-8 max-w-2xl text-lg md:text-xl leading-relaxed font-semibold">
          {t.included.p}
        </p>
        <p className="mt-2 text-ink/70">{t.included.note}</p>
      </Reveal>
      <div className="mt-14 grid md:grid-cols-3 gap-4">
        <Reveal className="rounded-3xl bg-lawn text-linen p-8" data-testid="included-children">
          <p className="lbl text-sage">{t.included.kidsLabel}</p>
          <p className="disp text-4xl mt-4">{t.included.kidsText}</p>
        </Reveal>
        <Reveal delay={80} className="rounded-3xl bg-linen p-8" data-testid="included-tourist-tax">
          <p className="lbl">{t.included.taxLabel}</p>
          <p className="disp text-4xl mt-4 tab">{t.included.taxTitle}</p>
          <p className="mt-3 leading-relaxed">{t.included.taxText}</p>
        </Reveal>
        <Reveal delay={160} className="rounded-3xl bg-linen p-8 flex flex-col justify-between" data-testid="included-quote">
          <div>
            <p className="lbl">{t.included.priceLabel}</p>
            <p className="disp text-4xl mt-4">{t.included.priceTitle}</p>
            <p className="mt-3 leading-relaxed">{t.included.priceText}</p>
          </div>
          <a href="#prenota" className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-coral text-ink py-3 font-bold hover:bg-ink hover:text-linen transition-colors" data-testid="included-quote-button">{t.included.cta} <ArrowUpRight className="h-4 w-4" /></a>
        </Reveal>
      </div>
    </div>
  </section>
  );
};
