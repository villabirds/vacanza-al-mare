import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

// PLACEHOLDER: tariffe indicative, da confermare (allineate al calcolo del backend)
const TIERS = [
  { id: "coppia", label: "Coppia", lo: ["€95", "bassa stagione · min 3 notti"], hi: ["€180", "alta stagione · min 7 notti"], dark: false },
  { id: "famiglia", label: "Famiglia", lo: ["€130", "media stagione · min 5 notti"], hi: ["€180", "alta stagione · min 7 notti"], dark: true },
  { id: "settimana", label: "Settimana", lo: ["€595", "7 notti a €85, bassa stagione"], hi: ["€1.260", "7 notti a €180"], dark: false },
];

export const Tariffs = () => {
  const [high, setHigh] = useState(false);
  return (
    <section id="tariffe" className="bg-sand text-ink py-24 md:py-36" data-testid="tariffs-section">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <h2 className="disp h2-size">Tariffe</h2>
          <button type="button" onClick={() => setHigh(!high)} className="rounded-full bg-ink text-linen px-6 py-3 text-sm font-bold flex items-center gap-2 hover:bg-lawn transition-colors" data-testid="tariffs-season-toggle">
            {high ? "Mostra resto dell'anno" : "Mostra luglio e agosto"} <ArrowLeftRight className="h-4 w-4" />
          </button>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-4 tab">
          {TIERS.map((t) => {
            const [price, note] = high ? t.hi : t.lo;
            return (
              <div key={t.id} className={`rounded-3xl p-8 ${t.dark ? "bg-lawn text-linen" : "bg-linen"}`} data-testid={`tariff-${t.id}`}>
                <p className="lbl">{t.label}</p>
                <p key={price} className="disp text-6xl mt-4 fade" data-testid={`tariff-${t.id}-price`}>{price}</p>
                <p className="mt-2 text-sm">{note}</p>
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-sm text-ink/70">Prezzi indicativi a notte per l'intera casa, da confermare al momento della richiesta.</p>
      </div>
    </section>
  );
};
