import { Check, ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { LANGS, useLang } from "@/i18n";

const FLAGS = {
  it: (<><rect width="10" height="20" fill="#009246" /><rect x="10" width="10" height="20" fill="#fff" /><rect x="20" width="10" height="20" fill="#ce2b37" /></>),
  en: (
    <>
      <rect width="30" height="20" fill="#012169" />
      <path d="M0 0l30 20M30 0L0 20" stroke="#fff" strokeWidth="4" />
      <path d="M0 0l30 20M30 0L0 20" stroke="#c8102e" strokeWidth="1.6" />
      <path d="M15 0v20M0 10h30" stroke="#fff" strokeWidth="6" />
      <path d="M15 0v20M0 10h30" stroke="#c8102e" strokeWidth="3.4" />
    </>
  ),
  de: (<><rect width="30" height="6.67" fill="#000" /><rect y="6.67" width="30" height="6.67" fill="#dd0000" /><rect y="13.33" width="30" height="6.67" fill="#ffce00" /></>),
  es: (<><rect width="30" height="20" fill="#aa151b" /><rect y="5" width="30" height="10" fill="#f1bf00" /></>),
  fr: (<><rect width="10" height="20" fill="#002395" /><rect x="10" width="10" height="20" fill="#fff" /><rect x="20" width="10" height="20" fill="#ed2939" /></>),
};

export const Flag = ({ code, className = "h-4 w-6" }) => (
  <svg viewBox="0 0 30 20" className={`${className} rounded-[3px] shadow-[0_0_0_1px_rgba(31,42,34,0.15)] overflow-hidden shrink-0`} aria-hidden="true">
    {FLAGS[code]}
  </svg>
);

export const LanguageSwitcher = () => {
  const { lang, setLang, t } = useLang();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" aria-label={t.nav.language} className="flex items-center gap-2 rounded-xl border border-ink/15 bg-white px-3 py-2 text-sm font-bold hover:border-lawn transition-colors" data-testid="language-switcher">
          <Flag code={lang} />
          <span className="uppercase">{lang}</span>
          <ChevronDown className="h-4 w-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-white min-w-[180px]" data-testid="language-menu">
        {LANGS.map((l) => (
          <DropdownMenuItem key={l.code} onSelect={() => setLang(l.code)} className="flex items-center gap-3 cursor-pointer py-2" data-testid={`language-option-${l.code}`}>
            <Flag code={l.code} />
            <span className="flex-1 font-semibold">{l.dict.langName}</span>
            {l.code === lang && <Check className="h-4 w-4 text-lawn" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
