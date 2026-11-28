import { Check } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { useLang } from "@/i18n";

const BarsArt = () => (
  <svg viewBox="0 0 220 120" className="w-full max-w-[260px]" aria-hidden="true">
    <path d="M20 112V18M200 112V18M20 18h180" stroke="#1f2a22" strokeWidth="8" strokeLinecap="round" />
    <path d="M70 112V70M150 112V70M62 70h24M134 70h24" stroke="#2f5d3a" strokeWidth="7" strokeLinecap="round" />
    <circle cx="95" cy="44" r="10" fill="none" stroke="#d9582b" strokeWidth="5" />
    <circle cx="125" cy="44" r="10" fill="none" stroke="#d9582b" strokeWidth="5" />
    <path d="M95 18v16M125 18v16" stroke="#d9582b" strokeWidth="3" />
    <path d="M0 114h220" stroke="#1f2a22" strokeWidth="4" />
  </svg>
);

export const Training = () => {
  const { t } = useLang();
  const tr = t.training;
  return (
    <section id="allenamento" className="bg-linen text-ink py-24 md:py-32" data-testid="training-section">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="rounded-[32px] bg-coral p-8 md:p-14 grid lg:grid-cols-12 gap-10 items-center" data-testid="training-box">
          <div className="lg:col-span-7">
            <p className="lbl font-bold">{tr.eyebrow}</p>
            <h2 className="disp h2-size mt-4">{tr.title}</h2>
            <p className="mt-6 text-lg leading-relaxed font-semibold max-w-2xl" data-testid="training-text">{tr.p}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {tr.tags.map((tag) => (
                <li key={tag} className="rounded-full bg-ink text-linen px-4 py-2 text-sm font-bold" data-testid="training-tag">{tag}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 rounded-3xl bg-linen p-8">
            <BarsArt />
            <p className="lbl mt-6">{tr.listTitle}</p>
            <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-4 gap-y-2" data-testid="training-equipment">
              {tr.items.map((it) => (
                <li key={it} className="flex gap-2 font-semibold"><Check className="h-5 w-5 text-lawn shrink-0" />{it}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
