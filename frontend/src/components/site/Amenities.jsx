import { BedDouble, Bath, CookingPot, Wifi, Baby, Umbrella, Bike, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { useLang } from "@/i18n";

const GROUPS = [
  ["letti", BedDouble], ["cortesia", Bath], ["cucina", CookingPot], ["comfort", Wifi],
  ["bambini", Baby], ["svago", Umbrella], ["richiesta", Bike], ["sicurezza", ShieldCheck],
];

export const Amenities = () => {
  const { t } = useLang();
  return (
  <section id="dotazioni" className="bg-linen text-ink pb-24 md:pb-36" data-testid="amenities-section">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-12">
        <h2 className="disp h2-size">{t.amenities.title}</h2>
        <p className="max-w-sm leading-relaxed">{t.amenities.sub}</p>
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {GROUPS.map(([id, Icon], i) => {
          const [title, items] = t.amenities.groups[i];
          return (
          <Reveal key={id} delay={(i % 4) * 70} className={`rounded-3xl p-7 ${id === "bambini" ? "bg-lawn text-linen" : "bg-white border border-ink/10"}`} data-testid={`amenity-${id}`}>
            <Icon className={`h-8 w-8 ${id === "bambini" ? "text-sage" : "text-coral"}`} />
            <h3 className="disp text-2xl mt-5">{title}</h3>
            <ul className="mt-4 space-y-2 text-[15px] leading-snug">
              {items.map((t) => (
                <li key={t} className="flex gap-2"><span className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${id === "bambini" ? "bg-sage" : "bg-lawn"}`} />{t}</li>
              ))}
            </ul>
          </Reveal>
          );
        })}
      </div>
    </div>
  </section>
  );
};
