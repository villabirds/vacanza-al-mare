import { Reveal } from "@/components/site/Reveal";

const STEPS = [
  ["Date e persone", <><rect key="a" x="6" y="10" width="48" height="42" rx="6" fill="none" stroke="#1f2a22" strokeWidth="3" /><rect key="b" x="14" y="24" width="10" height="10" fill="#d9582b" /></>],
  ["Ricevi il preventivo", <path d="M8 12h44v28H24l-12 10V40H8z" fill="none" stroke="#1f2a22" strokeWidth="3" />],
  ["Confermi con noi", <><rect key="a" x="6" y="16" width="48" height="30" rx="4" fill="#2f5d3a" /><rect key="b" x="6" y="22" width="48" height="6" fill="#1f2a22" /></>],
  ["Al mare a piedi", <><path key="a" d="M4 44c8-6 14 6 22 0s14 6 22 0 8-2 8-2" fill="none" stroke="#d9582b" strokeWidth="4" /><circle key="b" cx="40" cy="18" r="9" fill="#e6b25a" /></>],
];

export const Steps = () => (
  <section id="come-funziona" className="bg-linen text-ink py-24 md:py-36" data-testid="steps-section">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal as="h2" className="disp h2-size mb-12">Prenotare è semplice</Reveal>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {STEPS.map(([title, art], i) => (
          <Reveal key={title} delay={i * 90} className="shrink-0 w-[280px] rounded-3xl border-2 border-ink p-8 hover:bg-sage/40 transition-colors" data-testid={`step-${i + 1}`}>
            <span className="lbl text-ink/60 tab">0{i + 1}</span>
            <svg viewBox="0 0 60 60" className="h-20 w-20 mt-2" aria-hidden="true">{art}</svg>
            <h3 className="disp text-2xl mt-6">{title}</h3>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export const Reviews = () => (
  <section id="recensioni" className="bg-ink text-linen py-24 md:py-36" data-testid="reviews-section">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
      <Reveal>
        <h2 className="disp h2-size">Tornano ogni estate.</h2>
        <p className="mt-6 max-w-md leading-relaxed text-linen/80">Ospiti che tornano ogni estate, ottime recensioni.</p>
      </Reveal>
      <Reveal delay={120} className="rounded-3xl border-2 border-dashed border-linen/40 p-12" data-testid="reviews-placeholder">
        <p className="disp text-7xl text-salmon" aria-hidden="true">“ ”</p>
        <p className="mt-6 text-lg leading-relaxed">Le recensioni dei nostri ospiti saranno pubblicate qui.</p>
      </Reveal>
    </div>
  </section>
);
