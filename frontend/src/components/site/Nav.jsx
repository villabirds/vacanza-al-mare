import { SITE, LOGO } from "@/lib/site";

export const Logo = ({ className = "h-12 w-12" }) => (
  <img src={LOGO} alt={`Logo ${SITE.name} Costa Rei`} className={`${className} rounded-full`} />
);

const LINKS = [["#casa", "Casa"], ["#dotazioni", "Dotazioni"], ["#incluso", "Incluso"], ["#spiagge", "Spiagge"], ["#faq", "FAQ"]];

export const Nav = () => (
  <nav className="sticky top-0 z-40 bg-linen/90 backdrop-blur-md text-ink border-b border-ink/10" data-testid="main-nav">
    <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-6">
      <a href="#top" className="flex items-center gap-3" data-testid="nav-logo-link">
        <Logo />
        <span className="leading-none">
          <span className="disp text-xl tracking-tight block">{SITE.name}</span>
          <span className="lbl text-[10px] text-lawn">Costa Rei · Sardegna</span>
        </span>
      </a>
      <div className="hidden md:flex gap-8 text-sm font-semibold">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} className="hover:text-lawn transition-colors" data-testid={`nav-link-${label.toLowerCase()}`}>{label}</a>
        ))}
      </div>
      <a href="#top" className="rounded-xl bg-coral text-ink px-5 py-2 text-sm font-bold hover:bg-ink hover:text-linen transition-colors" data-testid="nav-prenota-button">
        Preventivo
      </a>
    </div>
  </nav>
);
