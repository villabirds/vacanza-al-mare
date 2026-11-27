import { MessageCircle, Phone, Mail } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SITE, whatsappLink, mailLink, LOGO } from "@/lib/site";
import { useLang } from "@/i18n";

export const Faq = () => {
  const { t } = useLang();
  return (
  <section id="faq" className="bg-sage text-ink py-24 md:py-36" data-testid="faq-section">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-4">
      <Reveal as="h2" className="disp h2-size md:col-span-3 mb-8">{t.faq.title}</Reveal>
      {t.faq.items.map(([q, a], i) => (
        <Reveal key={i} delay={(i % 3) * 80} className="rounded-3xl bg-linen p-8" data-testid={`faq-item-${i}`}>
          <h3 className="disp text-xl">{q}</h3>
          <p className="mt-2">{a}</p>
        </Reveal>
      ))}
    </div>
  </section>
  );
};

const btn = "rounded-2xl border-2 border-ink px-6 py-4 font-bold flex items-center gap-2 hover:bg-ink hover:text-linen transition-colors";

export const ContactCta = () => {
  const { t } = useLang();
  return (
  <section id="prenota" className="bg-coral text-ink py-24 md:py-36" data-testid="contact-section">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <h2 className="disp" style={{ fontSize: "clamp(48px,8vw,140px)" }}>{t.contact.title}</h2>
      <p className="mt-6 text-lg font-semibold">{t.contact.sub1}</p>
      <p className="mt-6 text-lg">{t.contact.sub2}</p>
      <div className="mt-12 flex flex-wrap justify-center gap-4">
        <a href="#top" className="rounded-2xl bg-ink text-linen px-8 py-4 font-bold hover:bg-lawn transition-colors" data-testid="cta-check-availability">{t.contact.cta}</a>
        <a href={whatsappLink(t.wa.default)} target="_blank" rel="noopener noreferrer" className={btn} data-testid="cta-whatsapp"><MessageCircle className="h-5 w-5" />WhatsApp</a>
        <a href={SITE.phoneHref} className={btn} data-testid="cta-call"><Phone className="h-5 w-5" />{t.contact.call}</a>
        <a href={mailLink(t.wa.mailSubject)} className={btn} data-testid="cta-email"><Mail className="h-5 w-5" />Email</a>
      </div>
    </div>
  </section>
  );
};

export const Footer = () => {
  const { t } = useLang();
  return (
  <footer className="bg-linen text-ink py-12" data-testid="footer">
    <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-6 text-sm">
      <span className="flex items-center gap-4"><img src={LOGO} alt={`Logo ${SITE.name} Costa Rei`} className="h-20 w-20 rounded-full" /><span><span className="disp text-xl block">{SITE.name}</span><span>{t.footer.rental} · {t.footer.location}</span></span></span>
      <span className="tab font-semibold" data-testid="footer-cin">CIN {SITE.cin}</span>
      <span className="flex gap-4">
        <a href={SITE.phoneHref} className="hover:text-lawn" data-testid="footer-phone">{SITE.phoneDisplay}</a>
        <a href={mailLink(t.wa.mailSubject)} className="hover:text-lawn" data-testid="footer-email">{SITE.email}</a>
      </span>
    </div>
  </footer>
  );
};

export const WhatsAppFloat = () => {
  const { t } = useLang();
  return (
  <a href={whatsappLink(t.wa.default)} target="_blank" rel="noopener noreferrer" aria-label={t.wa.float}
    className="fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full bg-lawn text-linen ring-2 ring-linen shadow-2xl flex items-center justify-center hover:scale-110 transition-transform" data-testid="whatsapp-float-button">
    <MessageCircle className="h-6 w-6" />
  </a>
  );
};
