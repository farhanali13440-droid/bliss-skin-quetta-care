import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import logo from "@/assets/bliss-logo.jpg.asset.json";
import receptionImg from "@/assets/clinic-reception-welcome-bliss-skin-clinic-quetta.jpg.asset.json";
import interiorImg from "@/assets/bliss-skin-clinic-interior-quetta.jpg.asset.json";
import {
  ADDRESS,
  CLINIC_NAME,
  PHONE_DISPLAY,
  TEL,
  TIMINGS,
  WA,
  waText,
} from "@/lib/clinic";

const DOCTOR_CHIPS = ["Acne & Acne Scars", "Melasma", "Hair Fall", "Laser Hair Removal", "PRP", "Hydrafacial"];

const COMMUNITY_JOIN_URL =
  "https://wa.me/923218102351?text=Assalam%20o%20Alaikum%2C%20I%20want%20to%20join%20The%20Bliss%20Skin%20Clinic%20and%20Aesthetic%20WhatsApp%20Community.";

const nav = [
  ["Services", "/#services"],
  ["About Dr. Mehnaaz", "/#about"],
  ["Online Consultation", "/#online"],
  ["FAQs", "/#faqs"],
  ["Contact", "/#contact"],
] as const;

const joinSteps = [
  "Button par click karein",
  "WhatsApp par message bhej dein",
  "Updates aur guidance hasil karein",
];

const communityFaqs = [
  {
    q: "Kya community free hai?",
    a: "Ji haan, community bilkul free hai. Ye sirf general maloomat ke liye hai.",
  },
  {
    q: "Number sab ko nazar aayega?",
    a: "Number ki visibility WhatsApp settings par depend karti hai. Clinic team guide karegi.",
  },
  {
    q: "Kya personal masla yahan discuss kar sakte hain?",
    a: "Yahan general maloomat milti hai. Personal ilaaj ke liye consultation zaroori hai.",
  },
  {
    q: "Male aur female dono join kar sakte hain?",
    a: "Ji haan, male aur female dono join kar sakte hain.",
  },
];

export const Route = createFileRoute("/whatsapp-community")({
  head: () => ({
    meta: [
      { title: `FREE WhatsApp Community | ${CLINIC_NAME}` },
      {
        name: "description",
        content:
          "Skin aur baalon ki general rehnumai ke liye The Bliss Skin Clinic and Aesthetic ki FREE WhatsApp Community join karein.",
      },
      { property: "og:title", content: `FREE WhatsApp Community | ${CLINIC_NAME}` },
      {
        property: "og:description",
        content:
          "Male aur female patients ke liye acne, melasma, hair fall, laser aur skin care ki maloomat.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: "https://bliss-skin-quetta-care.lovable.app/whatsapp-community",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://bliss-skin-quetta-care.lovable.app/whatsapp-community",
      },
    ],
  }),
  component: WhatsAppCommunity,
});

function WaIcon({ large = false }: { large?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${large ? "h-5 w-5" : "h-4 w-4"} shrink-0`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.5.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

function JoinButton() {
  return (
    <a
      href={COMMUNITY_JOIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 w-full max-w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-center text-sm font-semibold text-whatsapp-foreground shadow-md transition hover:opacity-90 sm:w-auto sm:px-8 sm:text-base"
    >
      <WaIcon large />
      FREE Community Join Karen
    </a>
  );
}

function WhatsAppCommunity() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background pb-[calc(5.5rem+env(safe-area-inset-bottom))] text-foreground sm:pb-0">
      <div className="bg-foreground px-5 py-2 text-xs text-background">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:justify-between">
          <span>
            Clinic timings: <strong className="font-semibold">{TIMINGS}</strong>
          </span>
          <span className="hidden sm:inline">A-One City, Brewery Road, Quetta</span>
          <a
            href={TEL}
            className="inline-flex min-h-11 items-center font-semibold text-gold-soft"
          >
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-2">
          <a href="/#top" className="flex shrink-0 items-center gap-2">
            <img
              src={logo.url}
              alt={`${CLINIC_NAME} logo`}
              className="h-12 w-12 shrink-0 object-contain mix-blend-multiply"
            />
            <span
              data-testid="header-name"
              className="hidden shrink-0 flex-col font-serif text-base font-semibold leading-[1.15] sm:flex"
            >
              <span className="block">The Bliss Skin Clinic</span>
              <span className="block text-gold">and Aesthetic</span>
            </span>
          </a>
          <nav
            className="hidden shrink-0 items-center gap-3 whitespace-nowrap text-xs lg:flex xl:gap-6 xl:text-sm"
            aria-label="Main"
          >
            {nav.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="inline-flex min-h-11 items-center hover:text-gold"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={TEL}
              aria-label="Call"
              className="grid h-11 w-11 place-items-center rounded-full border border-gold text-gold sm:hidden"
            >
              <PhoneIcon />
            </a>
            <a
              href={TEL}
              className="hidden min-h-11 items-center justify-center gap-2 rounded-full border border-gold px-4 py-2 text-sm font-medium text-gold transition hover:bg-gold-soft/40 sm:inline-flex"
            >
              <PhoneIcon />Call
            </a>
            <a
              href={waText("Hello, I would like to book a consultation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold-gradient px-4 py-2 text-sm font-medium text-primary-foreground shadow-md transition hover:opacity-90"
            >
              <WaIcon />WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center lg:hidden"
            >
              <span className="space-y-1.5">
                <span className="block h-px w-5 bg-foreground" />
                <span className="block h-px w-5 bg-foreground" />
                <span className="block h-px w-5 bg-foreground" />
              </span>
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-border px-5 py-3 lg:hidden" aria-label="Mobile">
            {nav.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="block py-2.5"
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section id="top" className="relative overflow-hidden bg-ivory px-5 pb-16 pt-12 sm:pt-20">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold-soft/60 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            <div className="text-center lg:text-left">
              <p className="text-xs uppercase tracking-[0.25em] text-gold">
                The Bliss Skin Clinic and Aesthetic — Quetta
              </p>
              <h1 className="mt-5 text-[clamp(2.1rem,4.6vw,3.75rem)] font-semibold leading-[1.12]">
                Skin aur baalon ki rehnumai ke liye{" "}
                <span className="inline-block rounded-xl bg-gold-gradient px-3 py-1 font-sans text-[0.78em] font-semibold tracking-tight text-primary-foreground shadow-md ring-2 ring-gold-soft">
                  FREE
                </span>{" "}
                WhatsApp Community
              </h1>
              <div className="mt-8 flex justify-center lg:justify-start">
                <JoinButton />
              </div>
              <div
                data-testid="hero-quick-steps"
                className="mx-auto mt-5 grid max-w-xl grid-cols-3 gap-2 text-center text-xs font-medium sm:text-sm lg:mx-0 lg:text-left"
              >
                <span>1. Button dabayen</span>
                <span>2. WhatsApp open hoga</span>
                <span>3. Message bhej dein</span>
              </div>
              <p className="mt-4 text-sm font-semibold text-gold">
                Koi fees nahi. Sirf maloomat ke liye hai.
              </p>
            </div>
            <div className="mx-auto w-full max-w-xl overflow-hidden rounded-[2rem] border border-gold-soft bg-ivory shadow-sm">
              <img
                src={receptionImg.url}
                alt="Male and female patients being welcomed at the Bliss Skin Clinic reception in Quetta"
                fetchPriority="high"
                width={1119}
                height={630}
                className="block h-auto w-full bg-ivory object-contain object-center"
              />
            </div>
          </div>
        </section>

        <section aria-label="Clinic trust highlights" className="border-y border-border bg-background px-5 py-8">
          <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-3">
            {["10 Years Experience", "50,000+ Patients Treated", "FCPS Dermatologist"].map((item) => (
              <div key={item} className="border-l-2 border-gold pl-4">
                <p className="font-serif text-xl font-semibold leading-tight">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-5 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-8 rounded-[2rem] border border-gold-soft bg-ivory p-6 sm:p-10 lg:grid-cols-2 lg:p-12">
            <div className="overflow-hidden rounded-3xl bg-background">
              <img
                src={interiorImg.url}
                alt="Gold and white reception and treatment area inside Bliss Skin Clinic Quetta"
                loading="lazy"
                className="block h-auto w-full object-contain object-center"
              />
            </div>
            <div className="text-center lg:text-left">
              <h2 className="text-xs uppercase tracking-[0.25em] text-gold">Meet your doctor</h2>
              <p className="mt-3 font-serif text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-tight">
                Dr. Mehnaaz Zaffar
              </p>
              <p className="mt-3 text-gold">
                Dermatologist | MBBS, MCPS (Med), FCPS (Derm), Certified Aesthetic Physician
              </p>
              <p className="mt-4 font-serif text-xl italic">Healthy Skin. Confident You. Expert Care.</p>
              <ul className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                {DOCTOR_CHIPS.map((c) => (
                  <li key={c} className="rounded-full border border-gold bg-background px-4 py-2 text-sm">
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm font-medium">Brewery Road, Quetta</p>
            </div>
          </div>
        </section>

        <section className="bg-ivory px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight">
              Clinic timings aur locations
            </h2>
            <div className="mx-auto mt-5 h-px w-16 bg-gold" />
            <div className="mt-8 rounded-3xl border border-gold-soft bg-card p-6 sm:p-10">
              <p className="font-serif text-2xl font-semibold">{CLINIC_NAME}</p>
              <p className="mt-3 text-muted-foreground">{ADDRESS}</p>
              <p className="mt-4 text-xl font-bold">3:00 PM – 10:00 PM</p>
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center gap-2 font-medium text-gold"
              >
                <WaIcon />WhatsApp: {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight">
              Join karna bohat asaan hai
            </h2>
            <div className="mx-auto mt-5 h-px w-16 bg-gold" />
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {joinSteps.map((step, i) => (
                <li key={step} className="flex items-center gap-4 rounded-3xl border border-border bg-card p-6">
                  <span className="font-serif text-3xl font-semibold text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg font-semibold">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-ivory px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.25em] text-gold">Aapke sawalat</p>
              <h2 className="mt-3 text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight">
                Aksar poochay janay walay sawal
              </h2>
              <div className="mx-auto mt-5 h-px w-16 bg-gold" />
            </div>
            <div className="mt-10 space-y-3">
              {communityFaqs.map((faq) => (
                <details key={faq.q} className="group rounded-2xl border border-border bg-card px-5 py-4 sm:px-6 sm:py-5">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-semibold">
                    {faq.q}
                    <span className="shrink-0 text-gold transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-muted-foreground">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-16 text-center sm:py-20">
          <div className="mx-auto max-w-4xl rounded-[2rem] border border-gold-soft bg-ivory p-6 shadow-sm sm:p-10 lg:p-14">
            <h2 className="mx-auto max-w-2xl text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight">
              Aaj hi WhatsApp Community join karein
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
              Skin aur baalon ki sehat ke liye, maloomat se pehla qadam uthayein.
            </p>
            <div className="mt-8 flex justify-center">
              <JoinButton />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-ivory px-5 py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
          <img
            src={logo.url}
            alt={`${CLINIC_NAME} logo`}
            loading="lazy"
            className="h-24 w-24 object-contain mix-blend-multiply"
          />
          <p className="font-serif text-2xl font-semibold">{CLINIC_NAME}</p>
          <p className="max-w-md text-sm text-muted-foreground">{ADDRESS}</p>
          <p className="text-sm">
            {TIMINGS} ·{" "}
            <a href={TEL} className="inline-flex min-h-11 items-center text-gold">
              {PHONE_DISPLAY}
            </a>{" "}
            ·{" "}
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-gold"
            >
              WhatsApp
            </a>
          </p>
          <Link
            to="/whatsapp-community"
            className="inline-flex min-h-11 items-center rounded-full border border-gold px-5 text-sm font-medium text-gold transition hover:bg-gold-soft/40"
          >
            WhatsApp Community
          </Link>
          <p className="mt-4 max-w-xl text-xs text-muted-foreground">
            Disclaimer: Results vary from patient to patient. Treatment plans are decided after
            proper consultation and examination.
          </p>
          <p className="text-xs text-muted-foreground">© {CLINIC_NAME}</p>
        </div>
      </footer>

      <div
        data-testid="community-mobile-join"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-lg sm:hidden"
      >
        <JoinButton />
      </div>
    </div>
  );
}
