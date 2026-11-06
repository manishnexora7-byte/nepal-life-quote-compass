import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Award, BadgeCheck, Baby, Clock, Facebook, GraduationCap, HeartHandshake, Instagram, Linkedin,
  Mail, MapPin, Menu, MessageCircle, Phone, ShieldCheck, Sunset, Umbrella, Users, X, Youtube,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { LeadForm } from "@/components/LeadForm";
import { estimatePremium, formatNPR } from "@/lib/premium";
import portrait from "@/assets/agent-portrait.jpg";

const AGENT = {
  name: "Ramesh Adhikari",
  license: "NIA Licence No. 12345",
  years: 15,
  phone: "9800000000",
  email: "ramesh.adhikari@example.com",
  office: "NLIC Branch, Kamaladi, Kathmandu",
};
const WA = `https://wa.me/977${AGENT.phone}?text=${encodeURIComponent("Namaste! I'd like to know more about NLIC plans.")}`;
const VIBER = `viber://chat?number=%2B977${AGENT.phone}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${AGENT.name} | Senior Life Insurance Agent – Nepal Life (NLIC)` },
      { name: "description", content: "Licensed Senior Agent at Nepal Life Insurance. Endowment, child education, term and retirement plans. Free consultation & premium estimate." },
      { property: "og:title", content: `${AGENT.name} – Securing Futures Across Nepal` },
      { property: "og:description", content: "Personal guidance on Nepal Life Insurance plans. Estimate your premium and book a free consultation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  ["Home", "#home"], ["About", "#about"], ["Insurance Plans", "#plans"],
  ["Premium Calculator", "#calculator"], ["Contact", "#contact"],
] as const;

const PLANS = [
  { icon: Umbrella, name: "Jeevan Sahara", type: "Endowment Plan", category: "Endowment (Jeevan Sahara)", desc: "Life cover plus a guaranteed lump sum with bonus at maturity — savings and protection together.", points: ["Bonus additions", "Loan facility", "Tax benefit"] },
  { icon: Baby, name: "Ketaketi Sunaulo", type: "Child Education Plan", category: "Child Education (Ketaketi Sunaulo)", desc: "Fund your child's higher education with planned payouts, even if you aren't there.", points: ["Premium waiver", "Staged payouts", "Education focused"] },
  { icon: ShieldCheck, name: "Term Assurance", type: "Pure Protection", category: "Term Assurance", desc: "High life cover at the lowest premium, so your family's lifestyle stays protected.", points: ["Low premium", "High cover", "Riders available"] },
  { icon: Sunset, name: "Retirement Plans", type: "Pension & Annuity", category: "Retirement / Pension Plan", desc: "Build a steady income for your golden years with disciplined long-term saving.", points: ["Regular income", "Flexible vesting", "Peace of mind"] },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalPlan, setModalPlan] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <a href="#home" className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-full bg-gradient-navy font-display text-lg font-bold text-gold">
              {AGENT.name.split(" ").map((w) => w[0]).join("")}
            </span>
            <span className="leading-tight">
              <span className="block font-display text-base font-bold text-primary">{AGENT.name}</span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-secondary">Nepal Life · Senior Agent</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map(([l, h]) => (
              <a key={h} href={h} className="text-sm font-medium text-foreground/80 transition-colors hover:text-secondary">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="cta" className="hidden sm:inline-flex"><a href="#contact">Book Free Consultation</a></Button>
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-border bg-background px-4 py-3 lg:hidden">
            {NAV.map(([l, h]) => (
              <a key={h} href={h} onClick={() => setMenuOpen(false)} className="block py-2.5 font-medium">{l}</a>
            ))}
            <Button asChild variant="cta" className="mt-2 w-full"><a href="#contact" onClick={() => setMenuOpen(false)}>Book Free Consultation</a></Button>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden bg-gradient-navy text-primary-foreground">
        <div className="absolute -right-32 -top-32 size-[28rem] rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
              <BadgeCheck className="size-4" /> Authorised NLIC Senior Agent
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
              Securing Futures <span className="text-gold">&</span> Dreams Across Nepal
            </h1>
            <p className="mt-6 max-w-xl text-lg text-primary-foreground/80">
              {AGENT.years}+ years helping families choose the right Nepal Life plan. Licensed by the Nepal Insurance Authority ({AGENT.license}) — honest advice, lifelong service.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="whatsapp" size="xl"><a href={WA} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp Now</a></Button>
              <Button asChild variant="gold" size="xl"><a href="#calculator">Get Quote</a></Button>
            </div>
            <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-primary-foreground/15 pt-6">
              {[["500+", "Families insured"], [`${AGENT.years}+`, "Years experience"], ["MDRT", "Qualifier"]].map(([n, l]) => (
                <div key={l}><div className="font-display text-2xl font-bold text-gold">{n}</div><div className="text-xs text-primary-foreground/70">{l}</div></div>
              ))}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border-2 border-gold/50" />
            <img src={portrait} alt={`${AGENT.name}, Senior Agent at Nepal Life Insurance`} width={896} height={1088} className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-elegant" />
            <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-card p-4 text-card-foreground shadow-elegant">
              <span className="grid size-11 place-items-center rounded-full bg-secondary text-secondary-foreground"><Award className="size-5" /></span>
              <div><div className="text-sm font-bold">MDRT Qualifier</div><div className="text-xs text-muted-foreground">Million Dollar Round Table</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="eyebrow">About me</p>
            <h2 className="mt-3 text-3xl font-bold text-primary sm:text-4xl">Your trusted partner in financial protection</h2>
            <p className="mt-5 text-muted-foreground">
              Namaste! I'm {AGENT.name}, a Senior Life Insurance Agent with Nepal Life Insurance Company. For over {AGENT.years} years I've helped families, professionals and business owners across Nepal plan for education, retirement and the unexpected.
            </p>
            <div className="mt-6 rounded-xl border border-border bg-muted p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-primary"><BadgeCheck className="size-4 text-secondary" /> Licensing</div>
              <p className="mt-2 text-sm text-muted-foreground">{AGENT.license} · Registered with Nepal Insurance Authority · Agent code with NLIC available on request.</p>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-3">
            {[
              { i: Award, t: "MDRT Qualifier", d: "Recognised among the world's top life insurance professionals." },
              { i: Users, t: "500+ Happy Families", d: "Insured across Kathmandu Valley and beyond." },
              { i: HeartHandshake, t: "Claim Support", d: "Personal help through every step of the claim process." },
              { i: GraduationCap, t: "Needs-Based Advice", d: "Plans matched to your goals — never a one-size-fits-all sale." },
            ].map(({ i: Icon, t, d }) => (
              <div key={t} className="rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-elegant">
                <Icon className="size-8 text-secondary" />
                <h3 className="mt-4 text-lg font-semibold text-primary">{t}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
            <div className="rounded-2xl bg-gradient-navy p-6 text-primary-foreground sm:col-span-2">
              <h3 className="text-lg font-semibold text-gold">Core values</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Integrity", "Transparency", "Lifelong service", "Family first", "Prompt response"].map((v) => (
                  <span key={v} className="rounded-full border border-primary-foreground/20 px-3 py-1 text-sm">{v}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="bg-muted py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Featured NLIC products</p>
            <h2 className="mt-3 text-3xl font-bold text-primary sm:text-4xl">Plans for every stage of life</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => (
              <article key={p.name} className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-elegant">
                <span className="grid size-12 place-items-center rounded-xl bg-accent text-secondary transition-colors group-hover:bg-secondary group-hover:text-secondary-foreground"><p.icon className="size-6" /></span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{p.type}</p>
                <h3 className="mt-1 text-xl font-bold text-primary">{p.name}</h3>
                <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.desc}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {p.points.map((pt) => <li key={pt} className="flex items-center gap-2"><BadgeCheck className="size-4 text-gold" />{pt}</li>)}
                </ul>
                <Button variant="outline" className="mt-6 rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground" onClick={() => setModalPlan(p.category)}>Request Info</Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PremiumEstimator />

      {/* Contact */}
      <section id="contact" className="bg-gradient-navy py-20 text-primary-foreground lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-gold">Free consultation</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Let's plan your family's future together</h2>
            <p className="mt-4 max-w-md text-primary-foreground/75">Share a few details and I'll call you at your preferred time — no obligation, no pressure.</p>
            <ul className="mt-8 space-y-4">
              <li className="flex gap-3"><Phone className="size-5 text-gold" /> +977 {AGENT.phone}</li>
              <li className="flex gap-3"><Mail className="size-5 text-gold" /> {AGENT.email}</li>
              <li className="flex gap-3"><MapPin className="size-5 text-gold" /> {AGENT.office}</li>
              <li className="flex gap-3"><Clock className="size-5 text-gold" /> Sun–Fri, 8 AM – 8 PM</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-card p-6 text-card-foreground shadow-elegant sm:p-8">
            <LeadForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-deep text-primary-foreground/75">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
          <div>
            <div className="font-display text-xl font-bold text-primary-foreground">{AGENT.name}</div>
            <p className="mt-1 text-sm text-gold">Senior Agent · Nepal Life Insurance Co. Ltd.</p>
            <p className="mt-4 text-sm">{AGENT.office}<br />+977 {AGENT.phone}<br />{AGENT.email}</p>
          </div>
          <div>
            <div className="font-semibold text-primary-foreground">Quick links</div>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV.map(([l, h]) => <li key={h}><a href={h} className="hover:text-gold">{l}</a></li>)}
            </ul>
          </div>
          <div>
            <div className="font-semibold text-primary-foreground">Chat with me</div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button asChild variant="whatsapp" size="sm"><a href={WA} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp</a></Button>
              <Button asChild variant="ghostLight" size="sm"><a href={VIBER}><Phone /> Viber</a></Button>
            </div>
            <div className="mt-5 flex gap-3">
              {[Facebook, Instagram, Linkedin, Youtube].map((I, i) => (
                <a key={i} href="#" aria-label="Social profile" className="grid size-9 place-items-center rounded-full border border-primary-foreground/20 transition-colors hover:border-gold hover:text-gold"><I className="size-4" /></a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10">
          <p className="mx-auto max-w-7xl px-4 py-6 text-xs leading-relaxed text-primary-foreground/55 sm:px-6">
            Disclaimer: This is the personal website of an authorised agent of Nepal Life Insurance Company Ltd. (NLIC) and is not the official NLIC website. Insurance is the subject matter of solicitation. Premium estimates are indicative only; actual premiums, benefits and terms depend on NLIC underwriting and the policy document. Please read the policy terms carefully before purchasing. © {new Date().getFullYear()} {AGENT.name}.
          </p>
        </div>
      </footer>

      <Dialog open={!!modalPlan} onOpenChange={(o) => !o && setModalPlan(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-primary">Request plan info</DialogTitle>
            <DialogDescription>Get brochure details and a personalised quote for {modalPlan}.</DialogDescription>
          </DialogHeader>
          {modalPlan && <LeadForm key={modalPlan} defaultCategory={modalPlan} source="plan_modal" compact />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PremiumEstimator() {
  const [age, setAge] = useState(30);
  const [sum, setSum] = useState(1_000_000);
  const [term, setTerm] = useState(20);
  const est = useMemo(() => estimatePremium(age, sum, term), [age, sum, term]);

  const rows = [
    { label: "Age", value: `${age} years`, min: 18, max: 65, step: 1, v: age, set: setAge, lo: "18", hi: "65" },
    { label: "Sum Assured", value: formatNPR(sum), min: 100_000, max: 10_000_000, step: 100_000, v: sum, set: setSum, lo: "1 Lakh", hi: "1 Crore" },
    { label: "Policy Term", value: `${term} years`, min: 5, max: 30, step: 1, v: term, set: setTerm, lo: "5 yrs", hi: "30 yrs" },
  ];

  return (
    <section id="calculator" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">Premium estimator</p>
        <h2 className="mt-3 text-3xl font-bold text-primary sm:text-4xl">Estimate your premium in seconds</h2>
      </div>
      <div className="mt-12 grid gap-8 overflow-hidden rounded-3xl border border-border bg-card shadow-elegant lg:grid-cols-5">
        <div className="space-y-9 p-6 sm:p-10 lg:col-span-3">
          {rows.map((r) => (
            <div key={r.label}>
              <div className="flex items-baseline justify-between">
                <span className="font-semibold text-primary">{r.label}</span>
                <span className="font-display text-xl font-bold text-secondary">{r.value}</span>
              </div>
              <Slider className="mt-4" min={r.min} max={r.max} step={r.step} value={[r.v]} onValueChange={([x]) => r.set(x ?? r.v)} aria-label={r.label} />
              <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>{r.lo}</span><span>{r.hi}</span></div>
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-center bg-gradient-navy p-8 text-primary-foreground sm:p-10 lg:col-span-2">
          <p className="text-sm uppercase tracking-wider text-primary-foreground/70">Estimated annual premium</p>
          <p className="mt-2 font-display text-4xl font-bold text-gold sm:text-5xl">{formatNPR(est.annual)}</p>
          <p className="mt-2 text-primary-foreground/80">≈ {formatNPR(est.monthly)} / month</p>
          <div className="mt-6 space-y-1 border-t border-primary-foreground/15 pt-4 text-sm text-primary-foreground/75">
            <div className="flex justify-between"><span>Cover</span><span>{formatNPR(sum)}</span></div>
            <div className="flex justify-between"><span>Total paid over term</span><span>{formatNPR(est.annual * term)}</span></div>
          </div>
          <Button asChild variant="cta" size="xl" className="mt-8"><a href="#contact">Get Exact Quote</a></Button>
          <p className="mt-4 text-xs text-primary-foreground/55">Indicative endowment-style estimate only. Final premium is set by NLIC.</p>
        </div>
      </div>
    </section>
  );
}
