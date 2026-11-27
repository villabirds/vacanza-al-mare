import { useState } from "react";
import axios from "axios";
import { format } from "date-fns";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { API } from "@/lib/site";
import { useLang } from "@/i18n";

const FIELDS = [["name", "text"], ["email", "email"], ["phone", "tel"]];

const AGES = Array.from({ length: 18 }, (_, i) => i);

const ChildAges = ({ form, setForm, t }) => {
  const setAge = (i, v) => {
    const ages = [...form.children_ages];
    ages[i] = Number(v);
    setForm({ ...form, children_ages: ages });
  };
  return (
    <div className="grid grid-cols-2 gap-2 mt-1" data-testid="booking-children-ages">
      {Array.from({ length: form.children_count }, (_, i) => (
        <div key={i} className="grid gap-1">
          <Label className="text-xs">{t.dialog.childAge(i + 1)}</Label>
          <Select value={form.children_ages[i] === undefined ? undefined : String(form.children_ages[i])} onValueChange={(v) => setAge(i, v)}>
            <SelectTrigger className="bg-linen rounded-xl h-10" data-testid={`booking-child-age-${i + 1}`}><SelectValue placeholder={t.dialog.agePick} /></SelectTrigger>
            <SelectContent className="bg-white max-h-64">
              {AGES.map((a) => <SelectItem key={a} value={String(a)} data-testid={`child-${i + 1}-age-option-${a}`}>{t.dialog.ageOption(a)}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      ))}
    </div>
  );
};

const ExtrasFields = ({ form, setForm, guests, t }) => (
  <div className="grid gap-3 rounded-2xl bg-white p-4" data-testid="booking-extras">
    <label className="flex items-center gap-3 font-semibold cursor-pointer">
      <Checkbox checked={form.with_children} onCheckedChange={(v) => setForm({ ...form, with_children: !!v })} data-testid="booking-with-children" />
      {t.dialog.withChildren}
    </label>
    {form.with_children && (
      <div className="pl-7 grid gap-1.5">
        <Label>{t.dialog.howMany}</Label>
        <Select value={String(form.children_count)} onValueChange={(v) => setForm({ ...form, children_count: Number(v), children_ages: form.children_ages.slice(0, Number(v)) })}>
          <SelectTrigger className="bg-linen rounded-xl h-10" data-testid="booking-children-count"><SelectValue /></SelectTrigger>
          <SelectContent className="bg-white">
            {Array.from({ length: Math.max(guests - 1, 1) }, (_, i) => i + 1).map((n) => <SelectItem key={n} value={String(n)} data-testid={`children-option-${n}`}>{n}</SelectItem>)}
          </SelectContent>
        </Select>
        <ChildAges form={form} setForm={setForm} t={t} />
        <p className="text-xs text-lawn font-semibold">{t.dialog.kidsHint}</p>
      </div>
    )}
    <label className="flex items-center gap-3 font-semibold cursor-pointer">
      <Checkbox checked={form.with_dogs} onCheckedChange={(v) => setForm({ ...form, with_dogs: !!v })} data-testid="booking-with-dogs" />
      {t.dialog.withDog}
    </label>
  </div>
);

const EMPTY = { name: "", email: "", phone: "", message: "", with_children: false, children_count: 1, children_ages: [], with_dogs: false };

export const BookingDialog = ({ open, onOpenChange, range, guests, nights, onSent }) => {
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const { t, lang, locale } = useLang();
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async () => {
    if (!form.name || !form.email || !form.phone) return toast.error(t.dialog.required);
    const ages = form.children_ages.slice(0, form.children_count);
    if (form.with_children && (ages.length < form.children_count || ages.some((a) => a === undefined))) return toast.error(t.dialog.ageRequired);
    setBusy(true);
    try {
      const { data } = await axios.post(`${API}/bookings`, {
        ...form, guests, lang, children_ages: form.with_children ? ages : [],
        check_in: format(range.from, "yyyy-MM-dd"), check_out: format(range.to, "yyyy-MM-dd"),
      });
      toast.success(t.dialog.success);
      onOpenChange(false);
      setForm(EMPTY);
      setBusy(false);
      onSent?.({ name: form.name, text: t.dialog.waText({ from: fmt(range.from), to: fmt(range.to), nights, guests, kids: form.with_children ? form.children_count : 0, ages: ages.map((a) => t.dialog.ageOption(a)).join(", "), dog: form.with_dogs, name: form.name }), id: data.booking_id });
    } catch (err) {
      toast.error(err.response?.status === 409 ? t.dialog.conflict : t.dialog.invalid);
      setBusy(false);
    }
  };

  const fmt = (d) => format(d, "d MMM", { locale });
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-linen text-ink rounded-3xl sm:max-w-lg" data-testid="booking-dialog">
        <DialogHeader>
          <DialogTitle className="disp text-3xl">{t.dialog.title}</DialogTitle>
          <DialogDescription className="text-ink/70 tab" data-testid="booking-dialog-summary">
            {t.dialog.summary(fmt(range.from), fmt(range.to), nights, guests)}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          {FIELDS.map(([k, type]) => (
            <div key={k} className="grid gap-1.5">
              <Label htmlFor={`bk-${k}`}>{t.dialog[k]}</Label>
              <Input id={`bk-${k}`} type={type} value={form[k]} onChange={set(k)} className="bg-white rounded-xl h-11" data-testid={`booking-input-${k}`} />
            </div>
          ))}
          <ExtrasFields form={form} setForm={setForm} guests={guests} t={t} />
          <div className="grid gap-1.5">
            <Label htmlFor="bk-message">{t.dialog.message}</Label>
            <Textarea id="bk-message" value={form.message} onChange={set("message")} className="bg-white rounded-xl" data-testid="booking-input-message" />
          </div>
        </div>
        <div className="grid gap-3 mt-2">
          <button type="button" disabled={busy} onClick={submit} className="rounded-2xl bg-coral text-ink py-4 font-bold flex items-center justify-center gap-2 hover:bg-ink hover:text-linen transition-colors disabled:opacity-70" data-testid="booking-send-request-button">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}{t.dialog.send}
          </button>
          <p className="text-center text-sm text-ink/70">{t.dialog.noPay}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
