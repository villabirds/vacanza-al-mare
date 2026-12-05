import { useLang } from "@/i18n";

export const Hero = () => {
  const { t } = useLang();
  return (
  <header id="top" className="relative overflow-hidden min-h-[92svh] bg-linen text-ink flex items-center" data-testid="hero-section">
    <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-12 gap-12 items-center w-full">
      <div className="lg:col-span-7 min-w-0">
        <p className="lbl fade f1 text-lawn font-bold mb-6">{t.hero.eyebrow}</p>
        <h1 className="disp break-words" style={{ fontSize: "clamp(44px,5.4vw,100px)" }} data-testid="hero-title">
          <span className="ln" key={`${t.langName}-1`}><span>{t.hero.lines[0]}</span></span>
          <span className="ln" key={`${t.langName}-2`}><span>{t.hero.lines[1]}</span></span>
          <span className="ln" key={`${t.langName}-3`}><span className="text-lawn">{t.hero.lines[2]}</span></span>
        </h1>
        <p className="fade f1 mt-8 max-w-lg text-lg leading-relaxed" data-testid="hero-differentiator">
          {t.hero.sub}
        </p>
      </div>
      <div className="lg:col-span-5 relative">
        <div className="gr absolute -inset-6 rounded-[32px] bg-sage" aria-hidden="true" />
        <div className="float"><img src="/images/villa-birds-principale.jpg" alt={t.gallery[0]} width="1672" height="941" fetchPriority="high" className="relative w-full aspect-[4/3] object-cover object-[45%_50%] rounded-[28px] shadow-xl" data-testid="hero-photo" /></div>
      </div>
    </div>
  </header>
  );
};

export const Marquee = () => {
  const { t } = useLang();
  const items = [...t.marquee, ...t.marquee];
  return (
    <section className="bg-lawn text-linen py-6 overflow-hidden" aria-label={t.marqueeLabel} data-testid="marquee">
      <div className="mq disp text-2xl md:text-4xl gap-10 whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} className="flex gap-10"><span>{t}</span><span className="text-salmon">/</span></span>
        ))}
      </div>
    </section>
  );
};
