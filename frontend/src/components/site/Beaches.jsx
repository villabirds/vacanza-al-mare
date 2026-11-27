import { Reveal } from "@/components/site/Reveal";
import { useLang } from "@/i18n";

const BEACHES = ["Piscina Rei", "Spiaggia delle Ginestre", "Scoglio di Peppino", "Cala di Monte Turnu", "Cala Sinzias", "Cala Pira", "Punta Molentis", "Porto Giunco", "Campu Longu", "Spiaggia di Solanas"];

export const Beaches = () => {
  const { t } = useLang();
  return (
  <section id="spiagge" className="bg-linen text-ink py-24 md:py-36" data-testid="beaches-section">
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12">
      <Reveal className="lg:col-span-4">
        <p className="lbl text-lawn font-bold mb-4">{t.beaches.eyebrow}</p>
        <h2 className="disp h2-size">{t.beaches.title}</h2>
        <p className="mt-6 leading-relaxed">{t.beaches.sub}</p>
      </Reveal>
      <ol className="lg:col-span-8 grid sm:grid-cols-2 gap-x-8">
        {BEACHES.map((name, i) => {
          const note = t.beaches.notes[i];
          return (
          <Reveal as="li" key={name} delay={(i % 2) * 60} className="flex gap-5 items-baseline border-b-2 border-ink/10 py-5" data-testid={`beach-${i + 1}`}>
            <span className="disp text-2xl text-coral tab w-10 shrink-0">{String(i + 1).padStart(2, "0")}</span>
            <span>
              <span className="disp text-2xl block">{name}</span>
              {note && <span className="block mt-1 text-ink/70">{note}</span>}
            </span>
          </Reveal>
          );
        })}
      </ol>
    </div>
  </section>
  );
};
