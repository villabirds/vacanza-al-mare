import { BedDouble, Bath, CookingPot, Wifi, Baby, Umbrella, Bike, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

const GROUPS = [
  ["letti", BedDouble, "Camere e letti", [
    "Camera matrimoniale: letto matrimoniale e culla su richiesta",
    "Cameretta: due letti singoli (possibile configurazione a castello più un letto aggiuntivo)",
    "Salone: divano letto matrimoniale",
    "Capienza massima: sei persone",
  ]],
  ["cortesia", Bath, "Biancheria e cortesia", [
    "Lenzuola per tutti i letti",
    "Kit asciugamani a persona",
    "Telo mare a persona",
    "Bagnoschiuma, shampoo, sapone per le mani, dentifricio, spazzolini da denti, carta igienica e rotoli da cucina: tutto nuovo e sigillato",
  ]],
  ["cucina", CookingPot, "Cucina", [
    "Completamente attrezzata con tutte le stoviglie, posate, piatti, bicchieri e tazze",
    "Forno, forno a microonde, bollitore, macchina del caffè",
    "Caffè incluso, sia in cialde sia in polvere con caffettiera",
    "Acqua, birra e una bottiglia di vino: tutto compreso nel prezzo",
  ]],
  ["comfort", Wifi, "Comfort", [
    "Wifi",
    "Aria condizionata, regolabile da remoto a distanza (anche con l'app)",
    "Smart TV con servizi multimediali",
    "Lavatrice",
    "Cassaforte",
    "Doccia esterna",
    "Carrellino per la spesa",
  ]],
  ["bambini", Baby, "Per i bambini", [
    "I bambini fino a 10 anni non pagano",
    "Culla su richiesta in camera matrimoniale",
    "Due seggioloni per i pasti, più un altro seggiolone",
    "Seggiolini per l'auto",
    "Giochi per bambini per la spiaggia",
  ]],
  ["svago", Umbrella, "Mare e svago", [
    "Ombrelloni e spiaggine",
    "Giochi da spiaggia, come racchette e pallone",
    "Due lettini nel prato per prendere il sole",
    "Giochi per lo svago: dama, scacchi, carte e altri giochi di società",
    "Attrezzatura per lo sport: sbarre, parallele, anelli; alcuni pesi",
  ]],
  ["richiesta", Bike, "Su richiesta", [
    "Biciclette",
    "SUP (stand up paddle)",
  ]],
  ["sicurezza", ShieldCheck, "Sicurezza", [
    "Videosorveglianza esterna, per maggiore sicurezza degli ospiti: può essere disattivata su richiesta",
    "Sistemi di sicurezza per fumo e gas",
    "Un estintore interno e uno esterno",
  ]],
];

export const Amenities = () => (
  <section id="dotazioni" className="bg-linen text-ink pb-24 md:pb-36" data-testid="amenities-section">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-12">
        <h2 className="disp h2-size">Cosa trovi in casa</h2>
        <p className="max-w-sm leading-relaxed">Tutto il necessario per una vacanza senza pensieri, già pronto al tuo arrivo.</p>
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {GROUPS.map(([id, Icon, title, items], i) => (
          <Reveal key={id} delay={(i % 4) * 70} className={`rounded-3xl p-7 ${id === "bambini" ? "bg-lawn text-linen" : "bg-white border border-ink/10"}`} data-testid={`amenity-${id}`}>
            <Icon className={`h-8 w-8 ${id === "bambini" ? "text-sage" : "text-coral"}`} />
            <h3 className="disp text-2xl mt-5">{title}</h3>
            <ul className="mt-4 space-y-2 text-[15px] leading-snug">
              {items.map((t) => (
                <li key={t} className="flex gap-2"><span className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${id === "bambini" ? "bg-sage" : "bg-lawn"}`} />{t}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
