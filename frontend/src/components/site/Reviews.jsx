import { useState } from "react";
import { Star, Languages } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { useLang } from "@/i18n";
import { REVIEWS, categoryAverages, overallAverage } from "@/lib/reviews";

const fmtScore = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(1));

const monthYear = (iso, lang) => {
  const [y, m] = iso.split("-").map(Number);
  const s = new Intl.DateTimeFormat(lang, { month: "long", year: "numeric" }).format(new Date(y, m - 1, 1));
  return s.charAt(0).toUpperCase() + s.slice(1);
};

const Summary = ({ r }) => (
  <Reveal className="rounded-3xl bg-linen text-ink p-8 lg:sticky lg:top-28" data-testid="reviews-summary">
    <p className="lbl">{r.summaryLabel}</p>
    <p className="disp mt-3 tab" style={{ fontSize: "clamp(64px,7vw,112px)" }} data-testid="reviews-summary-score">{fmtScore(overallAverage())}/10</p>
    <p className="mt-2 text-sm">{r.basedOn(REVIEWS.length)}</p>
    <ul className="mt-8 space-y-3">
      {categoryAverages().map(([c, v]) => (
        <li key={c} data-testid={`reviews-category-${c}`}>
          <div className="flex justify-between text-sm font-semibold tab"><span>{r.categories[c]}</span><span>{fmtScore(v)}</span></div>
          <div className="mt-1 h-2 rounded-full bg-sage/60 overflow-hidden"><div className="h-full rounded-full bg-lawn" style={{ width: `${v * 10}%` }} /></div>
        </li>
      ))}
    </ul>
  </Reveal>
);

const ReviewCard = ({ review, i }) => {
  const { t, lang } = useLang();
  const r = t.reviews;
  const [original, setOriginal] = useState(false);
  const translated = review.lang !== lang;
  const shown = translated && !original ? lang : review.lang;
  const meta = [r.countries[review.country], review.group && r.groups[review.group], review.date && monthYear(review.date, lang)].filter(Boolean);
  return (
    <Reveal delay={(i % 2) * 80} className="rounded-3xl bg-linen/5 border border-linen/15 p-7 flex flex-col" data-testid={`review-${review.id}`}>
      <div className="flex items-center justify-between gap-4">
        <span className="flex gap-0.5 text-salmon" aria-hidden="true">{Array.from({ length: 5 }, (_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}</span>
        <span className="rounded-full bg-sage text-ink px-3 py-1 text-sm font-bold tab" data-testid={`review-${review.id}-score`}>{review.score}/10</span>
      </div>
      {review.title && <h3 className="disp text-2xl mt-5 leading-tight" lang={shown}>“{review.title[shown]}”</h3>}
      {review.text && <p className="mt-4 leading-relaxed text-linen/85" lang={shown} data-testid={`review-${review.id}-text`}>{review.text[shown]}</p>}
      {review.scores && !review.text && (
        <p className="mt-4 text-sm text-linen/70">{Object.keys(review.scores).map((c) => `${r.categories[c]} ${review.scores[c]}`).join(" · ")}</p>
      )}
      <div className="mt-auto pt-6">
        <p className="font-bold">{review.name}</p>
        <p className="text-sm text-linen/70">{meta.join(" · ")}</p>
        {translated && (
          <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-linen/60">
            <Languages className="h-3.5 w-3.5" />
            {original ? r.originalIn[review.lang] : r.translatedFrom[review.lang]}
            <button type="button" onClick={() => setOriginal(!original)} className="underline underline-offset-2 hover:text-salmon transition-colors" data-testid={`review-${review.id}-toggle`}>
              {original ? r.showTranslation : r.showOriginal}
            </button>
          </p>
        )}
      </div>
    </Reveal>
  );
};

export const Reviews = () => {
  const { t } = useLang();
  return (
    <section id="recensioni" className="bg-ink text-linen py-24 md:py-36" data-testid="reviews-section">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="mb-12">
          <h2 className="disp h2-size">{t.reviews.title}</h2>
          <p className="mt-6 max-w-md leading-relaxed text-linen/80">{t.reviews.sub}</p>
        </Reveal>
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4"><Summary r={t.reviews} /></div>
          <div className="lg:col-span-8 grid md:grid-cols-2 gap-4">
            {REVIEWS.map((rv, i) => <ReviewCard key={rv.id} review={rv} i={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
};
