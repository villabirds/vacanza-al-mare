import { useState } from "react";
import axios from "axios";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { API, euro } from "@/lib/site";

const FIELDS = [
  ["name", "Nome e cognome", "text"],
  ["email", "Email", "email"],
  ["phone", "Telefono / WhatsApp", "tel"],
];

export const BookingDialog = ({ open, onOpenChange, range, guests, quote, onSent }) => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async () => {
    if (!form.name || !form.email || !form.phone) return toast.error("Compila nome, email e telefono.");
    setBusy(true);
    try {
      const { data } = await axios.post(`${API}/bookings`, {
        ...form, guests, pay_online: false,
        check_in: format(range.from, "yyyy-MM-dd"), check_out: format(range.to, "yyyy-MM-dd"),
      });
      toast.success("Richiesta inviata! Ti ricontattiamo al più presto.");
      onOpenChange(false);
      setForm({ name: "", email: "", phone: "", message: "" });
      setBusy(false);
      onSent?.({ name: form.name, text: `Ciao! Ho appena inviato una richiesta per Villa Birds: ${fmt(range.from)} → ${fmt(range.to)}, ${quote.nights} notti, ${guests} ospiti. Nome: ${form.name}.` , id: data.booking_id });
    } catch (err) {
      const d = err.response?.data?.detail;
      toast.error(typeof d === "string" ? d : "Controlla i dati inseriti e riprova.");
      setBusy(false);
    }
  };

  const fmt = (d) => format(d, "d MMM", { locale: it });
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-linen text-ink rounded-3xl sm:max-w-lg" data-testid="booking-dialog">
        <DialogHeader>
          <DialogTitle className="disp text-3xl">Quasi fatto.</DialogTitle>
          <DialogDescription className="text-ink/70 tab" data-testid="booking-dialog-summary">
            {fmt(range.from)} → {fmt(range.to)} · {quote.nights} notti · {guests} ospiti · totale indicativo {euro(quote.total)}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          {FIELDS.map(([k, label, type]) => (
            <div key={k} className="grid gap-1.5">
              <Label htmlFor={`bk-${k}`}>{label}</Label>
              <Input id={`bk-${k}`} type={type} value={form[k]} onChange={set(k)} className="bg-white rounded-xl h-11" data-testid={`booking-input-${k}`} />
            </div>
          ))}
          <div className="grid gap-1.5">
            <Label htmlFor="bk-message">Messaggio (culla, cane piccolo, orario di arrivo...)</Label>
            <Textarea id="bk-message" value={form.message} onChange={set("message")} className="bg-white rounded-xl" data-testid="booking-input-message" />
          </div>
        </div>
        <div className="grid gap-3 mt-2">
          <button type="button" disabled={busy} onClick={submit} className="rounded-2xl bg-coral text-ink py-4 font-bold flex items-center justify-center gap-2 hover:bg-ink hover:text-linen transition-colors disabled:opacity-70" data-testid="booking-send-request-button">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}Invia la richiesta
          </button>
          <p className="text-center text-sm text-ink/70">Nessun pagamento ora: ti ricontattiamo per confermare.</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
