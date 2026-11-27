import { useState } from "react";
import { format } from "date-fns";
import { useLang } from "@/i18n";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

const Cell = ({ label, value, testid, placeholder, className = "" }) => (
  <span className={`p-4 min-w-0 text-left block ${className}`} data-testid={testid}>
    <span className="lbl block">{label}</span>
    <span className={`mt-1 block font-semibold truncate ${value ? "" : "text-ink/45"}`}>{value || placeholder}</span>
  </span>
);

export const DateRangeField = ({ range, onChange, disabled }) => {
  const [open, setOpen] = useState(false);
  const { t, locale } = useLang();
  const fmt = (d) => (d ? format(d, "d MMM yyyy", { locale }) : "");
  const select = (r, day) => {
    if (range?.from && range?.to) return onChange({ from: day, to: undefined });
    onChange(r);
    if (r?.from && r?.to && r.from.getTime() !== r.to.getTime()) setOpen(false);
  };
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button type="button" className="grid grid-cols-2 w-full hover:bg-sage/30 transition-colors" data-testid="date-range-trigger">
          <Cell label={t.panel.checkin} placeholder={t.panel.pick} value={fmt(range?.from)} testid="checkin-display" className="border-r border-ink/20" />
          <Cell label={t.panel.checkout} placeholder={t.panel.pick} value={fmt(range?.to)} testid="checkout-display" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 bg-white" align="start" data-testid="date-range-popover">
        <Calendar
          mode="range"
          locale={locale}
          numberOfMonths={2}
          selected={range}
          onSelect={select}
          disabled={disabled}
          defaultMonth={range?.from || new Date()}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
};
