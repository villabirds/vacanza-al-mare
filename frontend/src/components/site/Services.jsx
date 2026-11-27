import { Reveal } from "@/components/site/Reveal";
import { IMAGES } from "@/lib/site";

const Crib = () => (<svg viewBox="0 0 48 48" className="h-16 w-16" aria-hidden="true"><path d="M6 26h36v12H6z" fill="none" stroke="#1f2a22" strokeWidth="3" /><path d="M14 26v12M22 26v12M30 26v12" stroke="#1f2a22" strokeWidth="2" /></svg>);
const Paw = () => (<svg viewBox="0 0 48 48" className="h-16 w-16" aria-hidden="true"><circle cx="24" cy="30" r="9" fill="#1f2a22" /><circle cx="12" cy="18" r="4" fill="#1f2a22" /><circle cx="24" cy="12" r="4" fill="#1f2a22" /><circle cx="36" cy="18" r="4" fill="#1f2a22" /></svg>);
const Park = () => (<svg viewBox="0 0 48 48" className="h-16 w-16" aria-hidden="true"><rect x="6" y="6" width="36" height="36" rx="8" fill="#1f2a22" /><path d="M18 36V14h8a6 6 0 0 1 0 12h-8" stroke="#d6e6ec" strokeWidth="4" fill="none" /></svg>);
const Sport = () => (<svg viewBox="0 0 48 48" className="h-16 w-16" aria-hidden="true"><path d="M6 10h36M14 10v30M34 10v30" stroke="#f0a17e" strokeWidth="4" /><circle cx="20" cy="24" r="5" fill="none" stroke="#fbf7f1" strokeWidth="3" /><circle cx="28" cy="24" r="5" fill="none" stroke="#fbf7f1" strokeWidth="3" /></svg>);

const ITEMS = [
  ["culla", Crib, "Culla", "Culla su richiesta in camera matrimoniale, seggioloni e seggiolini per l'auto.", "bg-sand text-ink"],
  ["cani", Paw, "Cani piccoli", "Ammessi cani di piccola taglia dopo averli segnalati.", "bg-sage text-ink"],
  ["parcheggio", Park, "Parcheggio", "Ampio parcheggio esterno non a pagamento.", "bg-mist text-ink"],
  ["sport", Sport, "Sport", "Sbarre, parallele, anelli; alcuni pesi.", "bg-ink text-linen"],
];

const PHOTO_ITEMS = [
  ["veranda", IMAGES.veranda, "Veranda", "Veranda coperta con tavolo, per mangiare all'aperto."],
  ["barbecue", IMAGES.barbecue, "Barbecue", "Barbecue in muratura in giardino."],
];

export const Services = () => (
  <section id="servizi" className="bg-linen text-ink py-24 md:py-36" data-testid="services-section">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal as="h2" className="disp h2-size mb-6">Servizi inclusi</Reveal>
      <Reveal as="p" className="max-w-xl mb-12 leading-relaxed">Casa dotata di tutto il necessario, comoda e funzionale.</Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ITEMS.map(([id, Icon, title, text, cls], i) => (
          <Reveal key={id} delay={i * 80} className={`rounded-3xl p-8 min-h-[260px] flex flex-col justify-between hover:-translate-y-1 ${cls}`} data-testid={`service-${id}`}>
            <Icon />
            <div>
              <h3 className="disp text-2xl">{title}</h3>
              <p className="mt-2">{text}</p>
            </div>
          </Reveal>
        ))}
        {PHOTO_ITEMS.map(([id, src, title, text], i) => (
          <Reveal key={id} delay={i * 80} className="sm:col-span-2 relative rounded-3xl overflow-hidden min-h-[300px] flex items-end" data-testid={`service-${id}`}>
            <img src={src} alt={title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
            <div className="relative p-8 text-linen">
              <h3 className="disp text-2xl">{title}</h3>
              <p className="mt-2">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
