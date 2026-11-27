import { useEffect, useState } from "react";
import axios from "axios";
import { format, startOfDay, parseISO, subDays } from "date-fns";
import { Loader2, Check, AlertCircle } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DateRangeField } from "@/components/site/DateRangeField";
import { BookingDialog } from "@/components/site/BookingDialog";
import { API, whatsappLink } from "@/lib/site";

const GUESTS = [1, 2, 3, 4, 5, 6];
const iso = (d) => format(d, "yyyy-MM-dd");

export const BookingPanel = () => {
  const [range, setRange] = useState();
  const [guests, setGuests] = useState("2");
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [booked, setBooked] = useState([]);
  const [sent, setSent] = useState(null);

  useEffect(() => {
    axios.get(`${API}/availability`).then((r) =>
      setBooked(r.data.booked.map((b) => ({ from: parseISO(b.check_in), to: subDays(parseISO(b.check_out), 1) })))
    ).catch(() => {});
  }, []);

  const onRange = (r) => { setRange(r); setQuote(null); setError(""); setSent(null); };

  const check = async (e) => {
    e.preventDefault();
    if (!range?.from || !range?.to) return setError("Scegli le date di arrivo e partenza.");
    setLoading(true); setError("");
    try {
      const { data } = await axios.post(`${API}/availability/check`, { check_in: iso(range.from), check_out: iso(range.to), guests: Number(guests) });
      setQuote(data);
      if (data.available) setOpen(true);
    } catch (err) {
      setError(err.response?.data?.detail || "Errore, riprova.");
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={check} className="tilt relative rounded-3xl bg-white text-ink p-8 shadow-2xl fade f2" aria-label="Richiedi un preventivo" data-testid="booking-panel">
      <p className="disp text-4xl" data-testid="panel-title">Preventivo su misura</p>
      <p className="mt-2 text-sm leading-relaxed">Il prezzo dipende dalle date e dal numero di persone: indicali qui e ti rispondiamo con il preventivo.</p>
      <div className="mt-6 rounded-2xl border border-ink/20 overflow-hidden">
        <DateRangeField range={range} onChange={onRange} disabled={[{ before: startOfDay(new Date()) }, ...booked]} />
        <div className="col-span-2 p-4 border-t border-ink/20">
          <span className="lbl block">Persone (max 6)</span>
          <Select value={guests} onValueChange={(v) => { setGuests(v); setQuote(null); }}>
            <SelectTrigger className="mt-1 h-auto border-0 p-0 shadow-none font-semibold focus:ring-0" data-testid="guests-select"><SelectValue /></SelectTrigger>
            <SelectContent className="bg-white">
              {GUESTS.map((g) => <SelectItem key={g} value={String(g)} data-testid={`guests-option-${g}`}>{g} {g === 1 ? "persona" : "persone"}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>
      {(!quote || quote.available) && (
        <button type="submit" disabled={loading} className="mt-6 w-full rounded-2xl bg-coral text-ink py-4 font-bold hover:bg-ink hover:text-linen transition-colors flex items-center justify-center gap-2 disabled:opacity-70" data-testid="check-availability-button">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}Richiedi preventivo
        </button>
      )}
      {error && <p className="mt-3 text-sm text-coral font-semibold" data-testid="booking-panel-error">{error}</p>}
      {quote && !quote.available && <p className="mt-4 flex gap-2 text-sm text-coral font-semibold" data-testid="quote-unavailable"><AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />Date non disponibili. Prova altre date o scrivici su WhatsApp.</p>}
      {sent && (
        <div className="mt-4 rounded-2xl bg-sage/50 p-4 text-sm" data-testid="request-sent-box">
          <p className="font-bold text-lawn flex items-center gap-2"><Check className="h-4 w-4" />Richiesta registrata, grazie {sent.name}!</p>
          <p className="mt-1">Per una risposta più rapida, mandaci i dettagli anche su WhatsApp.</p>
          <a href={whatsappLink(sent.text)} target="_blank" rel="noopener noreferrer" className="mt-3 block text-center rounded-xl bg-lawn text-linen py-2.5 font-bold hover:bg-ink transition-colors" data-testid="request-sent-whatsapp">Invia su WhatsApp</a>
        </div>
      )}
      <p className="mt-4 text-center text-sm">I bambini fino a 10 anni non pagano</p>
      {quote?.available && <BookingDialog open={open} onOpenChange={setOpen} range={range} guests={Number(guests)} nights={quote.nights} onSent={(info) => { setSent(info); setQuote(null); setRange(undefined); }} />}
    </form>
  );
};
