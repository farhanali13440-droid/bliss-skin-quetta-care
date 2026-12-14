import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import logo from "@/assets/bliss-logo.jpg.asset.json";
import {
  ADDRESS, CLINIC_NAME, LANGUAGES, PHONE_DISPLAY, TEL, TIMINGS, WA, waText,
  concerns, faqs, myths, reasons, services,
} from "@/lib/clinic";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${CLINIC_NAME} | Dermatologist in Quetta` },
      { name: "description", content: "Skin, hair and aesthetic care in Quetta by Dr. Mehnaaz Zaffar, FCPS (Derm), 10 years experience. Call or WhatsApp 0312 2812639." },
      { property: "og:title", content: CLINIC_NAME },
      { property: "og:description", content: "Expert skin, hair and aesthetic care in Quetta by a qualified dermatologist." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["Services", "#services"], ["About Dr. Mehnaaz", "#about"], ["Online Consultation", "#online"],
  ["FAQs", "#faqs"], ["Contact", "#contact"],
] as const;

function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.5.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

function WaButton({ msg = "Hello, I would like to book a consultation.", children = "WhatsApp Us", small = false }: { msg?: string; children?: ReactNode; small?: boolean }) {
  return (
    <a href={waText(msg)} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient font-medium text-primary-foreground shadow-md transition hover:opacity-90 ${small ? "px-4 py-2 text-sm" : "px-7 py-3.5"}`}>
      <WaIcon />{children}
    </a>
  );
}
function CallButton({ small = false }: { small?: boolean }) {
  return (
    <a href={TEL} className={`inline-flex items-center justify-center gap-2 rounded-full border border-gold font-medium text-gold transition hover:bg-gold-soft/40 ${small ? "px-4 py-2 text-sm" : "px-7 py-3.5"}`}>
      <PhoneIcon />Call {small ? "" : PHONE_DISPLAY}
    </a>
  );
}

function Section({ id, eyebrow, title, intro, children, ivory = false }: { id?: string; eyebrow: string; title: string; intro?: string; children: ReactNode; ivory?: boolean }) {
  return (
    <section id={id} className={`px-5 py-20 sm:py-28 ${ivory ? "bg-ivory" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">{title}</h2>
          <div className="mx-auto mt-5 h-px w-16 bg-gold" />
          {intro && <p className="mt-5 text-muted-foreground">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-2">
          <a href="#top" className="flex shrink-0 items-center gap-2">
            <img src={logo.url} alt={`${CLINIC_NAME} logo`} className="h-12 w-12 shrink-0 object-contain mix-blend-multiply" />
            <span data-testid="header-name" className="hidden shrink-0 flex-col font-serif text-base font-semibold leading-[1.15] sm:flex">
              <span className="block">The Bliss Skin Clinic</span>
              <span className="block text-gold">and Aesthetic</span>
            </span>
          </a>
          <nav className="hidden shrink-0 items-center gap-3 whitespace-nowrap text-xs lg:flex xl:gap-6 xl:text-sm" aria-label="Main">
            {nav.map(([l, h]) => <a key={h} href={h} className="hover:text-gold">{l}</a>)}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <a href={TEL} aria-label="Call" className="grid h-10 w-10 place-items-center rounded-full border border-gold text-gold sm:hidden"><PhoneIcon /></a>
            <div className="hidden sm:block"><CallButton small /></div>
            <WaButton small>WhatsApp</WaButton>
            <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="grid h-10 w-10 place-items-center lg:hidden">
              <span className="space-y-1.5"><span className="block h-px w-5 bg-foreground" /><span className="block h-px w-5 bg-foreground" /><span className="block h-px w-5 bg-foreground" /></span>
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-border px-5 py-3 lg:hidden" aria-label="Mobile">
            {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block py-2.5">{l}</a>)}
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden px-5 pb-20 pt-14 sm:pt-20">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold-soft/50 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="text-center lg:text-left">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Dr. Mehnaaz Zaffar · Dermatologist · Quetta</p>
            <h1 className="mt-5 text-5xl font-semibold leading-[1.05] sm:text-6xl">Expert skin, hair & aesthetic care in Quetta</h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground lg:mx-0">
              By a qualified dermatologist, FCPS (Derm), with 10 years of experience in dermatology. Honest advice, authentic products and care that focuses on real results.
            </p>
            <div className="mx-auto mt-4 max-w-xl lg:mx-0">
              <p className="text-sm font-medium text-gold">For Men &amp; Women · Male and female patients both welcome</p>
              <p className="mt-1 text-sm italic text-muted-foreground">Male aur female dono patients ke liye.</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <WaButton>Book on WhatsApp</WaButton>
              <CallButton />
            </div>
            <p className="mt-3 text-sm italic text-muted-foreground">Appointment ke liye abhi call ya WhatsApp karein.</p>
            <p className="mt-4 text-sm font-medium text-gold">✦ Discounted first consultation</p>
          </div>
          <div className="mx-auto w-full max-w-sm">
            <img src={logo.url} alt={CLINIC_NAME} fetchPriority="high" className="w-full mix-blend-multiply" />
          </div>
        </div>
        <div className="relative mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-4">
          {["FCPS Dermatologist", "10 Years Experience", "50,000+ Patients", "Certified Aesthetic Physician"].map((b) => (
            <div key={b} className="rounded-2xl border border-border bg-card px-4 py-5 text-center">
              <p className="font-serif text-lg font-semibold leading-tight">{b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <Section id="services" eyebrow="Our Services" title="Complete care for skin, hair & beauty" intro="Every treatment is planned after proper consultation and examination. Male and female patients both welcome." ivory>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <div key={s.title} className="rounded-3xl border border-border bg-card p-8">
              <p className="font-serif text-4xl text-gold">0{i + 1}</p>
              <h3 className="mt-2 text-2xl font-semibold">{s.title}</h3>
              <ul className="mt-5 space-y-2.5 text-[15px]">
                {s.items.map((it) => <li key={it} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center"><WaButton msg="Hello, I would like to ask about a treatment.">Ask about a treatment</WaButton></div>
      </Section>

      {/* Concerns */}
      <Section eyebrow="Common Concerns" title="What is troubling your skin?">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {concerns.map((c) => (
            <div key={c.title} className="flex flex-col rounded-3xl border border-border bg-card p-7">
              <h3 className="text-2xl font-semibold">{c.title}</h3>
              <p className="mt-3 flex-1 text-muted-foreground">{c.line}</p>
              <a href={waText(`Hello, I want to ask about ${c.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold hover:underline">
                <WaIcon />Ask on WhatsApp →
              </a>
            </div>
          ))}
        </div>
      </Section>

      {/* About */}
      <Section id="about" eyebrow="About the Doctor" title="Dr. Mehnaaz Zaffar" intro="Dermatologist · MBBS, MCPS (Med), FCPS (Derm) · Certified Aesthetic Physician" ivory>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-8">
            <h3 className="text-2xl font-semibold">Qualifications & experience</h3>
            <ul className="mt-5 space-y-3">
              {["MBBS", "MCPS (Med)", "FCPS (Derm)", "Certified Aesthetic Physician", "10 years of experience in dermatology", "Above 50,000 patients treated"].map((q) => (
                <li key={q} className="flex gap-3"><span className="text-gold">✦</span>{q}</li>
              ))}
            </ul>
            <h3 className="mt-8 text-2xl font-semibold">Hospital experience</h3>
            <ul className="mt-4 grid gap-2 text-muted-foreground sm:grid-cols-2">
              {["Bolan Medical Hospital Quetta", "Sandman Provincial Hospital Quetta", "Aga Khan Hospital Karachi", "Jinnah Hospital Karachi"].map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8">
            <h3 className="text-2xl font-semibold">Her approach</h3>
            <p className="mt-4 text-muted-foreground">Reliable, authentic, dedicated and transparent. Dr. Mehnaaz never uses cheap or unauthentic products, and follows an approach built on originality and results.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Reliable", "Authentic", "Dedicated", "Transparent"].map((t) => <span key={t} className="rounded-full bg-gold-soft/50 px-4 py-1.5 text-sm">{t}</span>)}
            </div>
            <h3 className="mt-8 text-2xl font-semibold">Languages spoken</h3>
            <p className="mt-3 text-muted-foreground">{LANGUAGES.join(" · ")}</p>
          </div>
        </div>
      </Section>

      {/* Why */}
      <Section eyebrow="Why Bliss" title="Why patients choose us">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {reasons.map((r) => (
            <div key={r.title} className="rounded-3xl border-t-2 border-gold bg-ivory p-6">
              <h3 className="text-xl font-semibold leading-snug">{r.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{r.line}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Myths */}
      <Section eyebrow="Honest Expectations" title="Myths & facts" intro="Good results start with the right information." ivory>
        <div className="grid gap-5 md:grid-cols-2">
          {myths.map((m) => (
            <div key={m.myth} className="rounded-3xl border border-border bg-card p-7">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Myth</p>
              <p className="mt-1 font-serif text-xl font-semibold">“{m.myth}”</p>
              <p className="mt-4 text-xs uppercase tracking-widest text-gold">Fact</p>
              <p className="mt-1 text-muted-foreground">{m.fact}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Online */}
      <section id="online" className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-gold-gradient p-10 text-center text-primary-foreground sm:p-16">
          <p className="text-xs uppercase tracking-[0.3em] opacity-90">Coming soon</p>
          <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Online Consultation</h2>
          <p className="mx-auto mt-5 max-w-xl opacity-95">We are starting online consultations for patients who live outside Quetta or cannot visit the clinic. Message us on WhatsApp to ask about it.</p>
          <a href={waText("Hello, I would like to ask about an online consultation.")} target="_blank" rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 font-medium text-gold shadow-md hover:opacity-90">
            <WaIcon />Ask on WhatsApp
          </a>
          <p className="mt-3 text-sm italic opacity-90">Online mashwaray ke liye WhatsApp karein.</p>
        </div>
      </section>

      {/* FAQs */}
      <Section id="faqs" eyebrow="FAQs" title="Frequently asked questions" ivory>
        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-border bg-card px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-semibold">
                {f.q}<span className="shrink-0 text-gold transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" eyebrow="Visit Us" title="Visit the clinic">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[["Address", ADDRESS], ["Timings", TIMINGS], ["Phone & WhatsApp", PHONE_DISPLAY], ["Languages", LANGUAGES.join(", ")]].map(([t, v]) => (
            <div key={t} className="rounded-3xl border border-border bg-card p-7">
              <p className="text-xs uppercase tracking-widest text-gold">{t}</p>
              <p className="mt-3 font-serif text-xl font-semibold leading-snug">{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <WaButton>Book on WhatsApp</WaButton>
          <CallButton />
        </div>
        <p className="mt-3 text-center text-sm italic text-muted-foreground">Appointment ke liye abhi call ya WhatsApp karein.</p>
      </Section>

      {/* Footer */}
      <footer className="border-t border-border bg-ivory px-5 py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
          <img src={logo.url} alt={`${CLINIC_NAME} logo`} loading="lazy" className="h-24 w-24 object-contain mix-blend-multiply" />
          <p className="font-serif text-2xl font-semibold">{CLINIC_NAME}</p>
          <p className="max-w-md text-sm text-muted-foreground">{ADDRESS}</p>
          <p className="text-sm">{TIMINGS} · <a href={TEL} className="text-gold">{PHONE_DISPLAY}</a> · <a href={WA} target="_blank" rel="noopener noreferrer" className="text-gold">WhatsApp</a></p>
          <p className="mt-4 max-w-xl text-xs text-muted-foreground">Disclaimer: Results vary from patient to patient. Treatment plans are decided after proper consultation and examination.</p>
          <p className="text-xs text-muted-foreground">© {CLINIC_NAME}</p>
        </div>
      </footer>
    </div>
  );
}
