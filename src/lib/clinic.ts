export const CLINIC_NAME = "The Bliss Skin Clinic and Aesthetic";
export const PHONE_DISPLAY = "0312 2812639";
export const TEL = "tel:+923122812639";
export const WA = "https://wa.me/923122812639";
export const ADDRESS = "A-One City Housing Scheme Phase One, near Al-Arif Plaza, Brewery Road, Quetta";
export const TIMINGS = "3:00 PM - 10:00 PM";
export const LANGUAGES = ["Urdu", "English", "Pashto", "Balochi", "Brahui"];
export const waText = (msg: string) => `${WA}?text=${encodeURIComponent(msg)}`;

export const services = [
  { title: "Skin Diseases", items: ["Allergy", "Acne and acne scars", "Melasma", "Hair fall", "Aging", "Nail problems", "Whole-body itching"] },
  { title: "Aesthetics", items: ["Botox", "Fillers", "Boosters", "Exosomes", "PRP", "Anti-aging", "Skin tightening", "BB glow", "Hydrafacial", "Whitening injections", "Peels"] },
  { title: "Lasers & Surgical", items: ["Laser hair removal", "Freckles laser", "Skin tightening lasers", "Skin rejuvenation", "Ingrown nail removal", "Mole removal", "Abscess, cyst and growth surgery", "Scar revision and subcision", "Skin cancer surgery"] },
];

export const concerns = [
  { title: "Acne & acne scars", line: "Acne can be controlled and scars improved with the right plan, usually over several sessions." },
  { title: "Melasma & pigmentation", line: "Pigmentation needs patience and sun care; we explain realistic timelines honestly." },
  { title: "Hair fall", line: "Hair fall has many causes. Finding the cause comes first, then the treatment." },
  { title: "Unwanted facial hair", line: "Laser hair removal reduces hair gradually across a course of sessions." },
  { title: "Dull skin & brightening", line: "Medical-grade options to improve glow and texture, chosen for your skin type." },
  { title: "Signs of aging", line: "Subtle, natural-looking options for fine lines and loose skin, after proper assessment." },
];

export const reasons = [
  { title: "A qualified FCPS dermatologist", line: "You are treated by a specialist doctor, not a salon." },
  { title: "Authentic products only", line: "No cheap or unauthentic products. Ever." },
  { title: "Honest guidance", line: "Clear advice on how many sessions and how long results may take." },
  { title: "Soft, polite, friendly staff", line: "A calm, respectful and welcoming experience." },
  { title: "Discounted first consultation", line: "Your first consultation is offered at a discount." },
];

export const myths = [
  { myth: "Results should appear after one visit.", fact: "Most skin and hair treatments take time and a number of sessions. Steady care gives better results." },
  { myth: "Laser causes cancer.", fact: "Laser used for skin treatments does not cause cancer. It is safe when done by a qualified doctor." },
  { myth: "Steroid creams like Dermovate or Betnovate cure every skin problem.", fact: "They are not a cure for every problem, and misuse can harm the skin. Use them only on a doctor's advice." },
  { myth: "Picking or squeezing acne helps it heal.", fact: "Picking acne makes scars worse. Let a dermatologist treat it properly." },
];

export const faqs = [
  { q: "How many sessions will I need?", a: "It depends on your concern, skin type and how your skin responds. After examining you, Dr. Mehnaaz will give an honest estimate of sessions and timelines." },
  { q: "Will my problem come back?", a: "Some conditions, such as acne, melasma or hair fall, can return depending on causes like hormones, sun exposure or lifestyle. We guide you on maintenance and prevention to keep results longer." },
  { q: "Is laser safe?", a: "Yes, when performed by a qualified doctor with proper settings for your skin. Laser does not cause cancer. Your suitability is checked during consultation." },
  { q: "How do I book an appointment?", a: `Simply call or WhatsApp us at ${PHONE_DISPLAY}. Our staff will guide you.` },
  { q: "Where is the clinic and what are the timings?", a: `${ADDRESS}. Timings: ${TIMINGS}.` },
  { q: "Do you offer online consultation?", a: "Online consultations for patients outside Quetta are being started. Send us a WhatsApp message to ask about it." },
];
