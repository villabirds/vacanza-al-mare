import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand, ShoppingBasket, Snowflake, Bus } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { GALLERY, IMAGES, SITE } from "@/lib/site";
import { Reveal } from "@/components/site/Reveal";
import { useLang } from "@/i18n";

const Lightbox = ({ index, setIndex }) => {
  const open = index !== null;
  const go = (d) => setIndex((i) => (i + d + GALLERY.length) % GALLERY.length);
  const { t } = useLang();
  const item = open ? { ...GALLERY[index], alt: t.gallery[index] } : null;
  return (
    <Dialog open={open} onOpenChange={(o) => !o && setIndex(null)}>
      <DialogContent className="max-w-5xl bg-ink border-0 p-3 sm:p-4 text-linen" data-testid="gallery-lightbox"
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
        <DialogTitle className="sr-only">{t.house.lightbox}</DialogTitle>
        {item && (
          <div className="relative">
            <img src={item.src} alt={item.alt} className="w-full max-h-[78vh] object-contain rounded-xl" data-testid="lightbox-image" />
            <button type="button" onClick={() => go(-1)} aria-label={t.house.prev} className="absolute left-2 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-linen text-ink flex items-center justify-center hover:bg-coral transition-colors" data-testid="lightbox-prev"><ChevronLeft /></button>
            <button type="button" onClick={() => go(1)} aria-label={t.house.next} className="absolute right-2 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-linen text-ink flex items-center justify-center hover:bg-coral transition-colors" data-testid="lightbox-next"><ChevronRight /></button>
            <p className="mt-3 text-sm flex justify-between tab"><span>{item.alt}</span><span>{index + 1} / {GALLERY.length}</span></p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export const PhotoBand = () => {
  const { t } = useLang();
  return (
  <section className="bg-linen" data-testid="photo-band">
    <div className="max-w-7xl mx-auto px-6 pt-16">
      <figure className="relative overflow-hidden rounded-3xl aspect-[4/3] md:aspect-[21/9]">
        <img src={IMAGES.giardino} alt={t.photoBand.alt} className="absolute inset-0 h-full w-full object-cover" />
        <figcaption className="absolute left-4 bottom-4 rounded-xl bg-linen/90 backdrop-blur px-4 py-2 text-sm font-bold">{t.photoBand.caption}</figcaption>
      </figure>
    </div>
  </section>
  );
};

export const House = () => {
  const [index, setIndex] = useState(null);
  const { t } = useLang();
  return (
    <section id="casa" className="bg-linen text-ink py-24 md:py-36" data-testid="house-section">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <h2 className="disp h2-size">{t.house.title}</h2>
          <div className="max-w-sm leading-relaxed">
            <p>{t.house.sub}</p>
            <p className="mt-2 text-sm font-semibold text-lawn tab" data-testid="house-cin">{t.house.rental} · CIN {SITE.cin}</p>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {GALLERY.map((g, i) => (
            <button type="button" key={g.id} onClick={() => setIndex(i)}
              className={`group relative overflow-hidden rounded-3xl bg-sand ${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`}
              data-testid={`gallery-${g.id}`}>
              <img src={g.src} alt={t.gallery[i]} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute right-3 top-3 h-9 w-9 rounded-full bg-linen/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><Expand className="h-4 w-4" /></span>
            </button>
          ))}
        </div>
      </div>
      <Lightbox index={index} setIndex={setIndex} />
    </section>
  );
};

export const Garden = () => {
  const { t } = useLang();
  return (
  <section id="giardino" className="bg-lawn text-linen py-24 md:py-36 overflow-hidden" data-testid="garden-section">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
      <div className="md:col-span-7 min-w-0">
        <p className="disp text-sage whitespace-nowrap" style={{ fontSize: "clamp(60px,8vw,140px)" }} aria-hidden="true">{t.garden.word}</p>
        <img src={IMAGES.esterno} alt={t.garden.alt} loading="lazy" className="mt-6 w-full aspect-[16/10] object-cover rounded-3xl" />
      </div>
      <Reveal className="md:col-span-5 min-w-0">
        <h2 className="disp h2-size">{t.garden.title}</h2>
        <p className="mt-8 text-lg leading-relaxed">{t.garden.p1}</p>
        <p className="mt-4 leading-relaxed text-linen/80">{t.garden.p2}</p>
      </Reveal>
    </div>
  </section>
  );
};

export const Sea = () => {
  const { t, lang } = useLang();
  return (
  <section id="mare" className="bg-mist text-ink py-24 md:py-36" data-testid="sea-section">
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-8 items-center">
      <Reveal className="lg:col-span-5">
        <p className="lbl text-lawn font-bold mb-4">{t.sea.eyebrow}</p>
        <h2 className="disp h2-size">{t.sea.title}</h2>
        <p className="mt-8 text-lg leading-relaxed">{t.sea.p}</p>
        <div className="mt-8 rounded-3xl bg-linen p-6" data-testid="sea-position">
          <p className="disp text-2xl">{t.sea.posTitle}</p>
          <p className="mt-3 leading-relaxed">{t.sea.posSub}</p>
          <ul className="mt-3 flex flex-wrap gap-2 text-sm font-semibold">
            {t.sea.places.map((p) => (
              <li key={p} className="rounded-full bg-mist px-3 py-1">{p}</li>
            ))}
          </ul>
          <ul className="mt-5 space-y-3 text-[15px] leading-snug" data-testid="sea-nearby">
            <li className="flex gap-3"><ShoppingBasket className="h-5 w-5 text-lawn shrink-0" />{t.sea.shops}</li>
            <li className="flex gap-3"><Snowflake className="h-5 w-5 text-lawn shrink-0" />{t.sea.coolers}</li>
            <li className="flex gap-3"><Bus className="h-5 w-5 text-lawn shrink-0" />{t.sea.transport}</li>
          </ul>
        </div>
      </Reveal>
      <div className="lg:col-span-7 grid grid-cols-2 gap-4">
        <img src={IMAGES.spiaggia} alt={t.sea.beachAlt} loading="lazy" className="w-full aspect-[3/4] object-cover rounded-3xl" data-testid="sea-photo-beach" />
        <img src={IMAGES.scogli} alt={t.sea.rocksAlt} loading="lazy" className="w-full aspect-[3/4] object-cover rounded-3xl mt-12" data-testid="sea-photo-rocks" />
      </div>
      <div className="lg:col-span-12 mt-8 overflow-hidden rounded-3xl border-2 border-ink/10">
        <iframe title={t.sea.map} src={`https://www.google.com/maps?q=Costa+Rei,+Sardegna&z=13&hl=${lang}&output=embed`} className="w-full h-[320px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" data-testid="sea-map" />
      </div>
    </div>
  </section>
  );
};
