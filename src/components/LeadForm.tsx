import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { leadSchema, submitLead } from "@/lib/leads.functions";

export const CATEGORIES = [
  "Endowment (Jeevan Sahara)",
  "Child Education (Ketaketi Sunaulo)",
  "Term Assurance",
  "Retirement / Pension Plan",
  "Not sure – need advice",
];
const TIMES = ["Morning (8–11 AM)", "Midday (11 AM–2 PM)", "Afternoon (2–5 PM)", "Evening (5–8 PM)"];

export function LeadForm({
  defaultCategory = "",
  source = "contact_form",
  compact = false,
  onDone,
}: {
  defaultCategory?: string;
  source?: "contact_form" | "plan_modal";
  compact?: boolean;
  onDone?: () => void;
}) {
  const send = useServerFn(submitLead);
  const [category, setCategory] = useState(defaultCategory);
  const [time, setTime] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? "").replace(/\s/g, ""),
      email: String(fd.get("email") ?? ""),
      category,
      preferred_time: time,
      message: String(fd.get("message") ?? ""),
      source,
    };
    const parsed = leadSchema.safeParse(payload);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      await send({ data: parsed.data });
      setDone(true);
      toast.success("Thank you! I'll call you at your preferred time.");
      onDone?.();
    } catch {
      toast.error("Something went wrong. Please try again or WhatsApp me.");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <CheckCircle2 className="size-12 text-whatsapp" />
        <h3 className="text-2xl font-semibold">Request received</h3>
        <p className="text-muted-foreground">I'll reach out personally at your preferred time.</p>
      </div>
    );
  }

  const err = (k: string) => errors[k] && <p className="text-xs text-destructive">{errors[k]}</p>;

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate>
      <div className="grid gap-1.5 sm:col-span-2">
        <Label htmlFor={`${source}-name`}>Full name</Label>
        <Input id={`${source}-name`} name="name" placeholder="Sita Sharma" maxLength={100} />
        {err("name")}
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor={`${source}-phone`}>Phone</Label>
        <Input id={`${source}-phone`} name="phone" type="tel" placeholder="98XXXXXXXX" maxLength={16} />
        {err("phone")}
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor={`${source}-email`}>Email (optional)</Label>
        <Input id={`${source}-email`} name="email" type="email" placeholder="you@example.com" maxLength={255} />
        {err("email")}
      </div>
      <div className="grid gap-1.5">
        <Label>Insurance category</Label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger><SelectValue placeholder="Choose a plan" /></SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
        {err("category")}
      </div>
      <div className="grid gap-1.5">
        <Label>Preferred time to call</Label>
        <Select value={time} onValueChange={setTime}>
          <SelectTrigger><SelectValue placeholder="Any time" /></SelectTrigger>
          <SelectContent>
            {TIMES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      {!compact && (
        <div className="grid gap-1.5 sm:col-span-2">
          <Label htmlFor={`${source}-message`}>Message (optional)</Label>
          <Textarea id={`${source}-message`} name="message" rows={3} maxLength={1000} placeholder="Tell me about your goals…" />
        </div>
      )}
      <Button type="submit" variant="cta" size="xl" disabled={loading} className="sm:col-span-2">
        {loading ? "Sending…" : "Request Free Consultation"}
      </Button>
    </form>
  );
}
