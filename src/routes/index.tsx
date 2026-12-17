import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import logo from "@/assets/bliss-logo.jpg.asset.json";
import heroImg from "@/assets/bliss-skin-clinic-quetta-hero.jpg.asset.json";
import skinImg from "@/assets/dermatologist-quetta-bliss-skin-clinic.jpg.asset.json";
import aestheticImg from "@/assets/hydrafacial-treatment-quetta-bliss-skin-clinic.jpg.asset.json";
import laserImg from "@/assets/laser-hair-removal-quetta-bliss-skin-clinic.jpg.asset.json";
import whyImg from "@/assets/clinic-reception-welcome-bliss-skin-clinic-quetta.jpg.asset.json";
import interiorImg from "@/assets/bliss-skin-clinic-interior-quetta.jpg.asset.json";
import onlineImg from "@/assets/online-dermatology-consultation-bliss-skin-clinic.jpg.asset.json";
import exteriorImg from "@/assets/bliss-skin-clinic-exterior-quetta.jpg.asset.json";
import ctaImg from "@/assets/bliss-skin-clinic-quetta-cta-background.jpg.asset.json";
import psoriasisImg from "@/assets/psoriasis-treatment-quetta-bliss-skin-clinic.jpg.asset.json";
import severeAcneImg from "@/assets/severe-acne-treatment-quetta-bliss-skin-clinic.jpg.asset.json";
import acneScarImg from "@/assets/acne-scar-treatment-quetta-bliss-skin-clinic.jpg.asset.json";
import hirsutismImg from "@/assets/hirsutism-laser-treatment-quetta-bliss-skin-clinic.jpg.asset.json";
import melasmaImg from "@/assets/melasma-treatment-quetta-bliss-skin-clinic.jpg.asset.json";

const conditionImages: Record<string, { src: string; alt: string }> = {
  "Psoriasis": { src: psoriasisImg.url, alt: "Dermatologist examining a male patient's forearm with psoriasis at Bliss Skin Clinic Quetta" },
  "Severe acne": { src: severeAcneImg.url, alt: "Female patient with acne consulting a dermatologist at Bliss Skin Clinic Quetta" },
  "Acne scars": { src: acneScarImg.url, alt: "Male patient receiving acne scar treatment at Bliss Skin Clinic Quetta" },
  "Hirsutism": { src: hirsutismImg.url, alt: "Female patient receiving laser treatment for unwanted facial hair at Bliss Skin Clinic Quetta" },
  "Melasma": { src: melasmaImg.url, alt: "Female patient with melasma discussing sun care with a dermatologist at Bliss Skin Clinic Quetta" },
};

const serviceImages = [
  { src: skinImg.url, alt: "Dermatologist examining a female patient's skin at Bliss Skin Clinic Quetta" },
  { src: aestheticImg.url, alt: "Female patient receiving a Hydrafacial treatment at Bliss Skin Clinic Quetta" },
  { src: laserImg.url, alt: "Male patient receiving laser hair removal treatment at Bliss Skin Clinic Quetta" },
];
import {
  ADDRESS, CLINIC_NAME, LANGUAGES, PHONE_DISPLAY, TEL, TIMINGS, WA, waText,
  MAPS_URL, concernChips, concernMessage, conditions, faqs, myths, reasons, services, steps,
} from "@/lib/clinic";
import { trackMetaContactClick } from "@/lib/metaPixel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${CLINIC_NAME} | Dermatologist in Quetta` },
      { name: "description", content: "Skin, hair and aesthetic care in Quetta by Dr. Mehnaaz Zaffar, FCPS (Derm), 10 years experience. Call or WhatsApp 0321 8102351." },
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
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold-gradient font-medium text-primary-foreground shadow-md transition hover:opacity-90 ${small ? "px-4 py-2 text-sm" : "px-7 py-3.5"}`}>
      <WaIcon />{children}
    </a>
  );
}
function CallButton({ small = false }: { small?: boolean }) {
  return (
    <a href={TEL} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold font-medium text-gold transition hover:bg-gold-soft/40 ${small ? "px-4 py-2 text-sm" : "px-7 py-3.5"}`}>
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
          <h2 className="mt-3 text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight">{title}</h2>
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
  const [chip, setChip] = useState<string | null>(null);
  return (
    <div onClickCapture={trackMetaContactClick} className="min-h-screen bg-background pb-[calc(4rem+env(safe-area-inset-bottom))] text-foreground md:pb-0">
      {/* 1. Top bar */}
      <div className="bg-foreground px-5 py-2 text-xs text-background">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:justify-between">
          <span>Clinic timings: <strong className="font-semibold">{TIMINGS}</strong></span>
          <span className="hidden sm:inline">A-One City, Brewery Road, Quetta</span>
          <a href={TEL} className="inline-flex min-h-11 items-center font-semibold text-gold-soft">Call {PHONE_DISPLAY}</a>
        </div>
      </div>

      {/* 2. Header */}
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
            {nav.map(([l, h]) => <a key={h} href={h} className="inline-flex min-h-11 items-center hover:text-gold">{l}</a>)}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <a href={TEL} aria-label="Call" className="grid h-11 w-11 place-items-center rounded-full border border-gold text-gold sm:hidden"><PhoneIcon /></a>
            <div className="hidden sm:block"><CallButton small /></div>
            <WaButton small>WhatsApp</WaButton>
            <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="grid h-11 w-11 place-items-center lg:hidden">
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

      {/* 3. Hero */}
      <section id="top" className="relative overflow-hidden bg-ivory px-5 pb-16 pt-14 sm:pt-20">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold-soft/60 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="text-center lg:text-left">
            <p className="text-xs uppercase tracking-[0.25em] text-gold">FCPS Dermatologist · Quetta · For Men &amp; Women</p>
            <h1 className="mt-5 text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.08]">Looking for a skin specialist in Quetta you can actually trust?</h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground lg:mx-0">
              Dr. Mehnaaz Zaffar treats skin, hair and aesthetic concerns, and explains the problem and your options before starting any treatment.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a href={TEL} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 font-medium text-primary-foreground shadow-md hover:opacity-90"><PhoneIcon />Call the clinic now</a>
              <a href={waText("Assalam o Alaikum, I want to book a consultation.")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold bg-background px-7 py-3.5 font-medium text-gold hover:bg-gold-soft/40"><WaIcon />WhatsApp us</a>
            </div>
            <p className="mt-3 text-sm italic text-muted-foreground">Male aur female dono patients ke liye · Abhi call ya WhatsApp karein.</p>
            <p className="mt-4 text-sm font-medium text-gold">Male and female patients both welcome · Discounted first consultation · Online consultation coming soon</p>
          </div>
          <div className="mx-auto w-full max-w-xl overflow-hidden rounded-[2rem] border border-gold-soft shadow-sm">
            <img src={heroImg.url} alt="Female and male patients in the premium reception of The Bliss Skin Clinic in Quetta" fetchPriority="high" width={1119} height={630} className="h-auto w-full bg-ivory object-contain object-center" />
          </div>
        </div>
      </section>

      {/* 4. Trust strip */}
      <section className="border-y border-border bg-background px-5 py-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 md:grid-cols-4">
          {[["FCPS Dermatologist", "qualified skin specialist"], ["10 Years Experience", "50,000+ patients"], ["3 - 10 PM", "clinic timings"], ["Brewery Road Quetta", "A-One City, near Al-Arif Plaza"]].map(([t, d]) => (
            <div key={t} className="border-l-2 border-gold pl-4">
              <p className="font-serif text-xl font-semibold leading-tight">{t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Concern chips */}
      <Section eyebrow="Start here" title="What is bothering you today?" intro="Tap what fits. We will write your message for you.">
        <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-2.5">
          {concernChips.map((c) => (
            <button key={c} type="button" aria-pressed={chip === c} onClick={() => setChip(chip === c ? null : c)}
              className={`min-h-11 max-w-full rounded-full border px-4 py-2 text-sm transition ${chip === c ? "border-gold bg-gold-gradient text-primary-foreground" : "border-border bg-card hover:border-gold"}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a data-testid="chip-whatsapp" href={waText(concernMessage(chip))} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 font-medium text-primary-foreground shadow-md hover:opacity-90">
            <WaIcon />Send this on WhatsApp
          </a>
          <a href={TEL} className="inline-flex min-h-11 items-center text-sm font-medium text-gold hover:underline">Prefer to talk? Call now</a>
        </div>
        <p className="mt-3 text-center text-sm text-muted-foreground">Replies during clinic hours.</p>
      </Section>

      {/* 6. Services */}
      <Section id="services" eyebrow="Our Services" title="Complete care for skin, hair & beauty" intro="Every treatment is planned after proper consultation and examination. Male and female patients both welcome." ivory>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div key={s.title} className="overflow-hidden rounded-3xl border border-border bg-card">
              {serviceImages[i] && <img src={serviceImages[i].src} alt={serviceImages[i].alt} loading="lazy" width={1119} height={630} className="h-auto w-full bg-ivory object-contain object-center" />}
              <div className="p-6 lg:p-8">
              <p className="font-serif text-4xl text-gold">0{i + 1}</p>
              <h3 className="mt-2 text-2xl font-semibold">{s.title}</h3>
              <ul className="mt-5 space-y-2.5 text-[15px]">
                {s.items.map((it) => <li key={it} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{it}</li>)}
              </ul>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center"><WaButton msg="Hello, I would like to ask about a treatment.">Ask about a treatment</WaButton></div>
      </Section>

      {/* 7. Why */}
      <Section eyebrow="Why Bliss" title="Why patients in Quetta choose Bliss">
        <div className="mb-10 aspect-[1119/630] w-full overflow-hidden rounded-3xl bg-ivory">
          <img src={whyImg.url} alt="Male and female patients being welcomed at the Bliss Skin Clinic reception in Quetta" loading="lazy" width={1119} height={630} className="block h-auto w-full object-contain object-center" />
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <div key={r.title} className="rounded-3xl border-t-2 border-gold bg-ivory p-7">
              <h3 className="text-2xl font-semibold leading-snug">{r.title}</h3>
              <p className="mt-3 text-muted-foreground">{r.line}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 8. Clinic */}
      <Section eyebrow="The Clinic" title="Know the clinic before you come" intro="A calm, clean clinic in A-One City, Brewery Road. No surprises when you arrive." ivory>
        <div className="grid items-stretch gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="self-center overflow-hidden rounded-3xl border border-gold-soft bg-ivory">
            <img src={interiorImg.url} alt="Gold and white reception and treatment area inside Bliss Skin Clinic Quetta" loading="lazy" width={1119} height={630} className="h-auto w-full bg-ivory object-contain object-center" />
          </div>
          <div className="flex flex-col justify-center rounded-3xl bg-foreground p-8 text-background sm:p-10">
            <p className="text-xs uppercase tracking-widest text-gold-soft">Address</p>
            <p className="mt-2 font-serif text-2xl leading-snug">{ADDRESS}</p>
            <p className="mt-6 text-xs uppercase tracking-widest text-gold-soft">Clinic timings</p>
            <p className="mt-2 font-serif text-2xl">{TIMINGS}</p>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 font-medium text-primary-foreground">Get directions →</a>
          </div>
        </div>
      </Section>

      {/* 9. About */}
      <section id="about" className="px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="mx-auto grid aspect-square w-full max-w-sm place-items-center rounded-[2rem] bg-gold-gradient text-primary-foreground">
            <div className="text-center">
              <p className="font-serif text-8xl font-semibold">MZ</p>
              <p className="mt-2 text-sm uppercase tracking-[0.3em]">Dr. Mehnaaz Zaffar</p>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Meet the doctor</p>
            <h2 className="mt-3 text-[clamp(2rem,4vw,3rem)] font-semibold">Dr. Mehnaaz Zaffar</h2>
            <p className="mt-3 text-muted-foreground">MBBS, MCPS (Med), FCPS (Derm) · Certified Aesthetic Physician</p>
            <p className="mt-5 text-lg">10 years of experience in dermatology and above 50,000 patients treated. Her approach is reliable, authentic, dedicated and transparent, and she never uses cheap or unauthentic products.</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-xl font-semibold">Hospital experience</h3>
                <ul className="mt-3 space-y-2 text-muted-foreground">
                  {["Bolan Medical Hospital Quetta", "Sandman Provincial Hospital Quetta", "Aga Khan Hospital Karachi", "Jinnah Hospital Karachi"].map((h) => <li key={h} className="flex gap-2"><span className="text-gold">✦</span>{h}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold">Languages</h3>
                <p className="mt-3 text-muted-foreground">{LANGUAGES.join(" · ")}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Reliable", "Authentic", "Dedicated", "Transparent"].map((t) => <span key={t} className="rounded-full bg-gold-soft/50 px-4 py-1.5 text-sm">{t}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Conditions */}
      <Section eyebrow="Experience" title="Conditions Dr. Mehnaaz regularly treats" intro="Results vary from patient to patient." ivory>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {conditions.map((c) => {
            const image = conditionImages[c.title];
            return (
              <div key={c.title} className="overflow-hidden rounded-3xl border border-border bg-card">
                {image && <img src={image.src} alt={image.alt} loading="lazy" width={1200} height={630} className="block aspect-[1200/630] h-auto w-full bg-ivory object-contain object-center" />}
                <div className="p-6">
                  <h3 className="text-2xl font-semibold">{c.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{c.line}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* 11. Steps */}
      <Section eyebrow="Simple & clear" title="How your first visit works">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="rounded-3xl border border-border bg-card p-6 lg:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-gradient font-serif text-2xl text-primary-foreground">{i + 1}</span>
              <h3 className="mt-5 text-2xl font-semibold leading-snug">{s.title}</h3>
              <p className="mt-3 text-muted-foreground">{s.line}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center font-medium text-gold">✦ Your first consultation is discounted.</p>
      </Section>

      {/* 12. Online */}
      <section id="online" className="px-5 pb-20 sm:pb-28">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-gold-gradient text-center text-primary-foreground">
          <img src={onlineImg.url} alt="Female patient having an online dermatology consultation from home" loading="lazy" width={1119} height={630} className="h-auto w-full bg-ivory object-contain object-center" />
          <div className="p-6 sm:p-10 lg:p-16">
          <p className="text-xs uppercase tracking-[0.3em] opacity-90">Coming soon</p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3rem)] font-semibold">Online Consultation</h2>
          <p className="mx-auto mt-5 max-w-xl opacity-95">For patients who live outside Quetta or cannot visit the clinic. Message us on WhatsApp to ask about it.</p>
          <a href={waText("Hello, I would like to ask about an online consultation.")} target="_blank" rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 font-medium text-gold shadow-md hover:opacity-90">
            <WaIcon />Ask on WhatsApp
          </a>
          <p className="mt-3 text-sm italic opacity-90">Online mashwaray ke liye WhatsApp karein.</p>
          </div>
        </div>
      </section>

      {/* 13. Myths */}
      <Section eyebrow="Honest Expectations" title="Myths & honest expectations" ivory>
        <div className="grid gap-5 md:grid-cols-2">
          {myths.map((m) => (
            <div key={m.myth} className="rounded-3xl border border-border bg-card p-7">
              <p className="font-serif text-xl font-semibold"><span className="text-muted-foreground line-through">{m.myth}</span></p>
              <p className="mt-2 text-muted-foreground"><span className="font-medium text-gold">Fact: </span>{m.fact}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 14. FAQs */}
      <Section id="faqs" eyebrow="FAQs" title="Questions patients ask">
        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-border bg-card px-6 py-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-semibold">
                {f.q}<span className="shrink-0 text-gold transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* 15. Contact */}
      <Section id="contact" eyebrow="Visit Us" title="Coming to see us" ivory>
        <img src={exteriorImg.url} alt="Gold and white exterior of The Bliss Skin Clinic in Quetta" loading="lazy" width={1119} height={630} className="mb-6 h-auto w-full rounded-3xl bg-ivory object-contain object-center" />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-6 lg:p-8">
            <p className="text-xs uppercase tracking-widest text-gold">Clinic timings</p>
            <p className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.25rem)] font-semibold">{TIMINGS}</p>
            <p className="mt-3 text-muted-foreground">Call or WhatsApp before you come so we can guide you.</p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6 lg:p-8">
            <p className="text-xs uppercase tracking-widest text-gold">Find us</p>
            <p className="mt-3 font-serif text-2xl font-semibold leading-snug">{ADDRESS}</p>
            <p className="mt-3">Phone / WhatsApp: <a href={TEL} className="inline-flex min-h-11 items-center font-medium text-gold">{PHONE_DISPLAY}</a></p>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold px-6 py-3 font-medium text-gold hover:bg-gold-soft/40">Get directions →</a>
          </div>
        </div>
      </Section>

      {/* 16. Final CTA */}
      <section className="relative isolate overflow-hidden bg-ivory px-5 py-20 text-center text-background sm:py-24">
        <div className="absolute inset-0 -z-20 flex items-center justify-center px-5 py-8">
          <img src={ctaImg.url} alt="The Bliss Skin Clinic logo over a soft gold clinic background" loading="lazy" width={1120} height={630} className="h-full max-h-full w-full max-w-2xl object-contain object-center" />
        </div>
        <div className="absolute inset-0 -z-10 bg-foreground/75" aria-hidden="true" />
        <h2 className="mx-auto max-w-3xl text-[clamp(2rem,4vw,3rem)] font-semibold">That skin problem is not going to fix itself</h2>
        <p className="mx-auto mt-5 max-w-xl opacity-80">Speak to Dr. Mehnaaz's clinic today and get an honest opinion on what can be done.</p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a href={TEL} className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 font-medium text-primary-foreground"><PhoneIcon />Call {PHONE_DISPLAY}</a>
          <a href={waText("Assalam o Alaikum, I want to book a consultation.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gold-soft px-7 py-3.5 font-medium text-gold-soft"><WaIcon />WhatsApp us</a>
        </div>
        <p className="mt-3 text-sm italic opacity-70">Appointment ke liye abhi call ya WhatsApp karein.</p>
      </section>

      {/* 17. Footer */}
      <footer className="border-t border-border bg-ivory px-5 py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
          <img src={logo.url} alt={`${CLINIC_NAME} logo`} loading="lazy" className="h-24 w-24 object-contain mix-blend-multiply" />
          <p className="font-serif text-2xl font-semibold">{CLINIC_NAME}</p>
          <p className="max-w-md text-sm text-muted-foreground">{ADDRESS}</p>
          <p className="text-sm">{TIMINGS} · <a href={TEL} className="inline-flex min-h-11 items-center text-gold">{PHONE_DISPLAY}</a> · <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-gold">WhatsApp</a></p>
          <Link to="/whatsapp-community" className="inline-flex min-h-11 items-center rounded-full border border-gold px-5 text-sm font-medium text-gold transition hover:bg-gold-soft/40">WhatsApp Community</Link>
          <p className="mt-4 max-w-xl text-xs text-muted-foreground">Disclaimer: Results vary from patient to patient. Treatment plans are decided after proper consultation and examination.</p>
          <p className="text-xs text-muted-foreground">© {CLINIC_NAME}</p>
        </div>
      </footer>

      {/* 18. Sticky mobile bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] md:hidden" data-testid="mobile-bar">
        <a href={TEL} className="flex items-center justify-center gap-2 py-4 font-medium text-gold"><PhoneIcon />Call Now</a>
        <a href={WA} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-gold-gradient py-4 font-medium text-primary-foreground"><WaIcon />WhatsApp</a>
      </div>
    </div>
  );
}
