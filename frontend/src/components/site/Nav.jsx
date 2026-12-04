import { SITE, LOGO } from "@/lib/site";
import { useLang } from "@/i18n";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";

export const Logo = ({ className = "h-12 w-12" }) => (
  <img src={LOGO} alt={`Logo ${SITE.name} Costa Rei`} className={`${className} rounded-full`} />
);

const LINKS = [["#casa", "casa"], ["#dotazioni", "dotazioni"], ["#incluso", "incluso"], ["#spiagge", "spiagge"], ["#recensioni", "recensioni"], ["#faq", "faq"]];

export const Nav = () => {
  const { t } = useLang();
  return (
  <nav className="sticky top-0 z-40 bg-linen/90 backdrop-blur-md text-ink border-b border-ink/10" data-testid="main-nav">
    <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-6">
      <a href="#top" className="flex items-center gap-3" data-testid="nav-logo-link">
        <Logo />
        <span className="leading-none">
          <span className="disp text-xl tracking-tight block">{SITE.name}</span>
          <span className="lbl text-[10px] text-lawn">{t.nav.tagline}</span>
        </span>
      </a>
      <div className="hidden lg:flex gap-7 text-sm font-semibold">
        {LINKS.map(([href, key]) => (
          <a key={href} href={href} className="hover:text-lawn transition-colors" data-testid={`nav-link-${key}`}>{t.nav[key]}</a>
        ))}
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
      <LanguageSwitcher />
      <a href="#prenota" className="hidden sm:inline-block rounded-xl bg-coral text-ink px-5 py-2 text-sm font-bold hover:bg-ink hover:text-linen transition-colors" data-testid="nav-prenota-button">
        {t.nav.cta}
      </a>
      </div>
    </div>
  </nav>
  );
};
