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
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { API } from "@/lib/site";

const FIELDS = [
  ["name", "Nome e cognome", "text"],
  ["email", "Email", "email"],
  ["phone", "Telefono / WhatsApp", "tel"],
];

const ExtrasFields = ({ form, setForm, guests }) => (
  <div className="grid gap-3 rounded-2xl bg-white p-4" data-testid="booking-extras">
    <label className="flex items-center gap-3 font-semibold cursor-pointer">
      <Checkbox checked={form.with_children} onCheckedChange={(v) => setForm({ ...form, with_children: !!v })} data-testid="booking-with-children" />
      Arriviamo con bambini
    </label>
    {form.with_children && (
      <div className="pl-7 grid gap-1.5">
        <Label>Quanti bambini?</Label>
        <Select value={String(form.children_count)} onValueChange={(v) => setForm({ ...form, children_count: Number(v) })}>
          <SelectTrigger className="bg-linen rounded-xl h-10" data-testid="booking-children-count"><SelectValue /></SelectTrigger>
          <SelectContent className="bg-white">
            {Array.from({ length: Math.max(guests - 1, 1) }, (_, i) => i + 1).map((n) => <SelectItem key={n} value={String(n)} data-testid={`children-option-${n}`}>{n}</SelectItem>)}
          </SelectContent>
        </Select>
        <p className="text-xs text-lawn font-semibold">I bambini fino a 10 anni non pagano: indica le età nel messaggio.</p>
      </div>
    )}
    <label className="flex items-center gap-3 font-semibold cursor-pointer">
      <Checkbox checked={form.with_dogs} onCheckedChange={(v) => setForm({ ...form, with_dogs: !!v })} data-testid="booking-with-dogs" />
      Arriviamo con un cane di piccola taglia
    </label>
  </div>
);

const EMPTY = { name: "", email: "", phone: "", message: "", with_children: false, children_count: 1, with_dogs: false };

export const BookingDialog = ({ open, onOpenChange, range, guests, nights, onSent }) => {
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async () => {
    if (!form.name || !form.email || !form.phone) return toast.error("Compila nome, email e telefono.");
    setBusy(true);
    try {
      const { data } = await axios.post(`${API}/bookings`, {
        ...form, guests,
        check_in: format(range.from, "yyyy-MM-dd"), check_out: format(range.to, "yyyy-MM-dd"),
      });
      toast.success("Richiesta inviata! Ti ricontattiamo al più presto.");
      onOpenChange(false);
      setForm(EMPTY);
      setBusy(false);
      onSent?.({ name: form.name, text: `Ciao! Ho appena inviato una richiesta di preventivo per Villa Birds: ${fmt(range.from)} → ${fmt(range.to)}, ${nights} notti, ${guests} persone${form.with_children ? `, di cui ${form.children_count} bambini` : ""}${form.with_dogs ? ", con cane di piccola taglia" : ""}. Nome: ${form.name}.` , id: data.booking_id });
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
          <DialogTitle className="disp text-3xl">Richiedi il preventivo.</DialogTitle>
          <DialogDescription className="text-ink/70 tab" data-testid="booking-dialog-summary">
            {fmt(range.from)} → {fmt(range.to)} · {nights} notti · {guests} persone · date disponibili
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          {FIELDS.map(([k, label, type]) => (
            <div key={k} className="grid gap-1.5">
              <Label htmlFor={`bk-${k}`}>{label}</Label>
              <Input id={`bk-${k}`} type={type} value={form[k]} onChange={set(k)} className="bg-white rounded-xl h-11" data-testid={`booking-input-${k}`} />
            </div>
          ))}
          <ExtrasFields form={form} setForm={setForm} guests={guests} />
          <div className="grid gap-1.5">
            <Label htmlFor="bk-message">Messaggio (età dei bambini, culla, seggiolini, bici o SUP...)</Label>
            <Textarea id="bk-message" value={form.message} onChange={set("message")} className="bg-white rounded-xl" data-testid="booking-input-message" />
          </div>
        </div>
        <div className="grid gap-3 mt-2">
          <button type="button" disabled={busy} onClick={submit} className="rounded-2xl bg-coral text-ink py-4 font-bold flex items-center justify-center gap-2 hover:bg-ink hover:text-linen transition-colors disabled:opacity-70" data-testid="booking-send-request-button">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}Invia la richiesta di preventivo
          </button>
          <p className="text-center text-sm text-ink/70">Nessun pagamento ora: il proprietario ti risponde con il prezzo.</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
