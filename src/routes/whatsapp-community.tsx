import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/bliss-logo.jpg.asset.json";
import receptionImg from "@/assets/clinic-reception-welcome-bliss-skin-clinic-quetta.jpg.asset.json";
import interiorImg from "@/assets/bliss-skin-clinic-interior-quetta.jpg.asset.json";
import acneImg from "@/assets/community-acne-4x3.jpg.asset.json";
import melasmaImg from "@/assets/community-melasma-4x3.jpg.asset.json";
import hairFallImg from "@/assets/community-hair-fall-4x3.jpg.asset.json";
import laserImg from "@/assets/community-laser-hair-removal-4x3.jpg.asset.json";
import aestheticImg from "@/assets/community-hydrafacial-prp-4x3.jpg.asset.json";
import mythImg from "@/assets/community-myth-vs-fact-4x3.jpg.asset.json";
import { CLINIC_NAME } from "@/lib/clinic";
import { trackJoinClick, type JoinButtonName } from "@/lib/join-click-tracking";
import { trackMetaJoinClick } from "@/lib/metaPixel";

const DOCTOR_CHIPS = ["Acne & Acne Scars", "Melasma", "Hair Fall", "Laser Hair Removal", "PRP", "Hydrafacial"];

const COMMUNITY_JOIN_URL =
  "https://chat.whatsapp.com/Dvx9iCe7XXEDKNHE5n9M2x";

const communityTopics = [
  {
    title: "Acne aur acne scars",
    line: "Acne aur nishanon ke bare mein aam rehnumai.",
    image: acneImg.url,
    alt: "Dermatologist examining a male patient's acne in a gold and white clinic",
  },
  {
    title: "Melasma aur pigmentation",
    line: "Pigmentation aur dhoop se hifazat ki maloomat.",
    image: melasmaImg.url,
    alt: "Dermatologist discussing facial pigmentation with a female patient",
  },
  {
    title: "Hair fall",
    line: "Baalon ki dekhbhal ke liye aam mashwaray.",
    image: hairFallImg.url,
    alt: "Dermatologist examining a male patient's hair and scalp",
  },
  {
    title: "Laser hair removal",
    line: "Laser ke sessions aur ehtiyat ki maloomat.",
    image: laserImg.url,
    alt: "Female patient receiving laser hair removal on her arm",
  },
  {
    title: "Hydrafacial / PRP / aesthetic maloomat",
    line: "In treatments ke bare mein bunyadi maloomat.",
    image: aestheticImg.url,
    alt: "Female patient receiving a Hydrafacial in a gold and white clinic",
  },
  {
    title: "Myth vs fact",
    line: "Skin care ki ghalat fehmiyon aur haqaiq ko samjhein.",
    image: mythImg.url,
    alt: "Doctor discussing skin care myths and facts with two patients",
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

function JoinButton({ buttonName }: { buttonName: JoinButtonName }) {
  return (
    <a
      href={COMMUNITY_JOIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        trackJoinClick(buttonName);
        trackMetaJoinClick(buttonName);
      }}
      className="inline-flex min-h-12 w-full max-w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-center text-sm font-semibold text-whatsapp-foreground shadow-md transition hover:opacity-90 sm:w-auto sm:px-8 sm:text-base"
    >
      <WaIcon large />
      FREE Community Join Karen
    </a>
  );
}

function WhatsAppCommunity() {
  return (
    <div className="min-h-screen bg-background pb-[calc(5.5rem+env(safe-area-inset-bottom))] text-foreground sm:pb-0">
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-3 px-5 py-3 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div data-testid="header-brand" className="flex min-w-0 items-center gap-2">
            <img
              src={logo.url}
              alt={`${CLINIC_NAME} logo`}
              className="h-12 w-12 shrink-0 object-contain mix-blend-multiply"
            />
            <span
              data-testid="header-name"
              className="flex flex-col font-serif text-sm font-semibold leading-[1.15] sm:text-base"
            >
              <span className="block">The Bliss Skin Clinic</span>
              <span className="block text-gold">and Aesthetic</span>
            </span>
          </div>
          <a
            href={COMMUNITY_JOIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackJoinClick("header");
              trackMetaJoinClick("header");
            }}
            className="inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-center text-sm font-semibold text-whatsapp-foreground shadow-md transition hover:opacity-90 sm:px-6"
          >
            <WaIcon />FREE WhatsApp Community
          </a>
        </div>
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
                <JoinButton buttonName="hero" />
              </div>
              <div
                data-testid="hero-quick-steps"
                className="mx-auto mt-5 grid max-w-xl grid-cols-3 gap-2 text-center text-xs font-medium sm:text-sm lg:mx-0 lg:text-left"
              >
                <span>1. Button dabayen</span>
                <span>2. WhatsApp open hoga</span>
                <span>3. Join Community dabayen</span>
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

        <section aria-labelledby="community-topics-heading" className="px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 id="community-topics-heading" className="text-center text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight">
              Community mein kya milega
            </h2>
            <div className="mx-auto mt-5 h-px w-16 bg-gold" />
            <div data-testid="community-topics" className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {communityTopics.map((topic) => (
                <article
                  key={topic.title}
                  className="overflow-hidden rounded-3xl border border-gold-soft bg-ivory"
                >
                  <img
                    src={topic.image}
                    alt={topic.alt}
                    loading="lazy"
                    width={840}
                    height={630}
                    className="block aspect-[4/3] h-auto w-full bg-ivory object-contain object-center"
                  />
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-semibold leading-tight">{topic.title}</h3>
                    <p className="mt-3 text-sm text-muted-foreground">{topic.line}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <JoinButton buttonName="cards_section_end" />
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-8 rounded-[2rem] border border-gold-soft bg-ivory p-6 sm:p-10 lg:grid-cols-2 lg:p-12">
            <div className="overflow-hidden rounded-3xl bg-background">
              <img
                src={interiorImg.url}
                alt="Gold and white reception and treatment area inside Bliss Skin Clinic Quetta"
                loading="lazy"
                width={1119}
                height={630}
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
            <div className="flex justify-center lg:col-span-2">
              <JoinButton buttonName="doctor_section_end" />
            </div>
          </div>
        </section>

      </main>

      <footer className="border-t border-border bg-ivory px-5 py-8">
        <p className="text-center text-xs text-muted-foreground">© {CLINIC_NAME}</p>
      </footer>

      <div
        data-testid="community-mobile-join"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-lg sm:hidden"
      >
        <JoinButton buttonName="sticky_mobile" />
      </div>
    </div>
  );
}
