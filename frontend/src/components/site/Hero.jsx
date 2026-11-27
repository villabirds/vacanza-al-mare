import { BookingPanel } from "@/components/site/BookingPanel";

const MARQUEE = ["Costa Rei, Sardegna", "Spiaggia a due passi", "Erba vera", "Tutto compreso", "Bambini fino a 10 anni gratis", "Ospiti che tornano ogni estate", "Parcheggio gratuito"];

export const Hero = () => (
  <header id="top" className="relative overflow-hidden min-h-[92svh] bg-linen text-ink flex items-center" data-testid="hero-section">
    <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-12 gap-12 items-center w-full">
      <div className="lg:col-span-7 min-w-0">
        <p className="lbl fade f1 text-lawn font-bold mb-6">Villa Birds · Costa Rei, Sardegna</p>
        <h1 className="disp break-words" style={{ fontSize: "clamp(56px,8vw,148px)" }} data-testid="hero-title">
          <span className="ln"><span>Si va</span></span>
          <span className="ln"><span>al mare</span></span>
          <span className="ln"><span className="text-lawn">a piedi.</span></span>
        </h1>
        <p className="fade f1 mt-8 max-w-lg text-lg leading-relaxed" data-testid="hero-differentiator">
          Casa curata e pulita, giardino con erba vera, spiaggia a due passi. Tutto compreso nel prezzo, tranne la tassa di soggiorno.
        </p>
      </div>
      <div className="lg:col-span-5 relative">
        <div className="gr absolute -inset-6 rounded-[32px] bg-sage" aria-hidden="true" />
        <div className="float"><BookingPanel /></div>
      </div>
    </div>
  </header>
);

export const Marquee = () => {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <section className="bg-lawn text-linen py-6 overflow-hidden" aria-label="Vantaggi" data-testid="marquee">
      <div className="mq disp text-2xl md:text-4xl gap-10 whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} className="flex gap-10"><span>{t}</span><span className="text-salmon">/</span></span>
        ))}
      </div>
    </section>
  );
};
