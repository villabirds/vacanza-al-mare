import { Reveal } from "@/components/site/Reveal";
import { useLang } from "@/i18n";

const ART = [
  (<><rect key="a" x="6" y="10" width="48" height="42" rx="6" fill="none" stroke="#1f2a22" strokeWidth="3" /><rect key="b" x="14" y="24" width="10" height="10" fill="#d9582b" /></>),
  (<path d="M8 12h44v28H24l-12 10V40H8z" fill="none" stroke="#1f2a22" strokeWidth="3" />),
  (<><rect key="a" x="6" y="16" width="48" height="30" rx="4" fill="#2f5d3a" /><rect key="b" x="6" y="22" width="48" height="6" fill="#1f2a22" /></>),
  (<><path key="a" d="M4 44c8-6 14 6 22 0s14 6 22 0 8-2 8-2" fill="none" stroke="#d9582b" strokeWidth="4" /><circle key="b" cx="40" cy="18" r="9" fill="#e6b25a" /></>),
];

export const Steps = () => {
  const { t } = useLang();
  return (
  <section id="come-funziona" className="bg-linen text-ink py-24 md:py-36" data-testid="steps-section">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal as="h2" className="disp h2-size mb-12">{t.steps.title}</Reveal>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {t.steps.items.map((title, i) => (
          <Reveal key={i} delay={i * 90} className="shrink-0 w-[280px] rounded-3xl border-2 border-ink p-8 hover:bg-sage/40 transition-colors" data-testid={`step-${i + 1}`}>
            <span className="lbl text-ink/60 tab">0{i + 1}</span>
            <svg viewBox="0 0 60 60" className="h-20 w-20 mt-2" aria-hidden="true">{ART[i]}</svg>
            <h3 className="disp text-2xl mt-6">{title}</h3>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
  );
};

export const Reviews = () => {
  const { t } = useLang();
  return (
  <section id="recensioni" className="bg-ink text-linen py-24 md:py-36" data-testid="reviews-section">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
      <Reveal>
        <h2 className="disp h2-size">{t.reviews.title}</h2>
        <p className="mt-6 max-w-md leading-relaxed text-linen/80">{t.reviews.sub}</p>
      </Reveal>
      <Reveal delay={120} className="rounded-3xl border-2 border-dashed border-linen/40 p-12" data-testid="reviews-placeholder">
        <p className="disp text-7xl text-salmon" aria-hidden="true">“ ”</p>
        <p className="mt-6 text-lg leading-relaxed">{t.reviews.placeholder}</p>
      </Reveal>
    </div>
  </section>
  );
};
