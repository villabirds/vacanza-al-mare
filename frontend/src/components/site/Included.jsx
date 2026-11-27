import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

export const Included = () => (
  <section id="incluso" className="bg-sand text-ink py-24 md:py-36" data-testid="included-section">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal>
        <p className="lbl text-lawn font-bold mb-4">Tutto compreso</p>
        <h2 className="disp" style={{ fontSize: "clamp(44px,6.5vw,110px)" }} data-testid="included-title">Non dovrete pensare a niente.</h2>
        <p className="mt-8 max-w-2xl text-lg md:text-xl leading-relaxed font-semibold">
          Gli ospiti non dovranno pensare a niente, perché è tutto compreso nel prezzo, tranne la tassa di soggiorno.
        </p>
        <p className="mt-2 text-ink/70">Bici e SUP restano su richiesta.</p>
      </Reveal>
      <div className="mt-14 grid md:grid-cols-3 gap-4">
        <Reveal className="rounded-3xl bg-lawn text-linen p-8" data-testid="included-children">
          <p className="lbl text-sage">Bambini</p>
          <p className="disp text-4xl mt-4">I bambini fino a 10 anni non pagano.</p>
        </Reveal>
        <Reveal delay={80} className="rounded-3xl bg-linen p-8" data-testid="included-tourist-tax">
          <p className="lbl">Tassa di soggiorno</p>
          <p className="disp text-4xl mt-4 tab">1 € a persona al giorno</p>
          <p className="mt-3 leading-relaxed">Per un massimo di 14 giorni, da versare in contanti all'arrivo. I bambini fino a 10 anni non pagano la tassa di soggiorno.</p>
        </Reveal>
        <Reveal delay={160} className="rounded-3xl bg-linen p-8 flex flex-col justify-between" data-testid="included-quote">
          <div>
            <p className="lbl">Prezzo</p>
            <p className="disp text-4xl mt-4">Preventivo su misura</p>
            <p className="mt-3 leading-relaxed">Il prezzo dipende dalle date e dal numero di persone. Indicali e ti rispondiamo con il preventivo.</p>
          </div>
          <a href="#top" className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-coral text-ink py-3 font-bold hover:bg-ink hover:text-linen transition-colors" data-testid="included-quote-button">Richiedi preventivo <ArrowUpRight className="h-4 w-4" /></a>
        </Reveal>
      </div>
    </div>
  </section>
);
