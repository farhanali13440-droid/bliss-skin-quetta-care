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

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

export const concernChips = ["Acne", "Acne scars", "Melasma / pigmentation", "Hair fall", "Unwanted facial hair", "Dull skin / brightening", "Allergy / itching", "Laser hair removal", "Not sure"];

export const concernMessage = (c: string | null) =>
  c === null
    ? "Assalam o Alaikum, I want to book a consultation at The Bliss Skin Clinic and Aesthetic."
    : c === "Not sure"
      ? "Assalam o Alaikum, I have a skin/hair concern but I am not sure what it is. I would like to book a consultation."
      : `Assalam o Alaikum, I want to book a consultation for ${c.toLowerCase()}.`;

export const reasons = [
  { title: "A qualified FCPS dermatologist", line: "You are seen by a specialist doctor with 10 years of experience, not a salon." },
  { title: "You are told what is wrong first", line: "Dr. Mehnaaz explains the problem and your options in plain words before any treatment starts." },
  { title: "Authentic products only", line: "No cheap or unauthentic products. Only what is right and genuine for your skin." },
  { title: "Honest guidance on sessions and timelines", line: "Clear, realistic advice on how many sessions you may need and how long results may take." },
  { title: "Everything under one roof", line: "Skin diseases, aesthetics, lasers and minor surgical procedures in one clinic." },
  { title: "Friendly staff, men and women welcome", line: "Soft, polite staff. Male and female patients are both welcome." },
];

export const conditions = [
  { title: "Psoriasis", line: "Well-controlled on regular follow-up." },
  { title: "Severe acne", line: "Brought under control with a proper treatment plan." },
  { title: "Acne scars", line: "Improved over a course of sessions." },
  { title: "Hirsutism", line: "Improvement with laser hair removal sessions." },
  { title: "Melasma", line: "Improvement with treatment, sun care and patience." },
];

export const steps = [
  { title: "You call or WhatsApp", line: "Tell us your concern and pick a time that suits you within clinic hours." },
  { title: "Dr. Mehnaaz examines you and explains options", line: "She checks your skin, explains what is going on and what can be done." },
  { title: "Treatment on your terms", line: "Your plan and number of sessions are decided together after the consultation." },
];

export const myths = [
  { myth: "Laser causes cancer.", fact: "Laser used for skin treatment does not cause cancer when done by a qualified doctor." },
  { myth: "Steroid creams fix every skin problem.", fact: "Creams like Dermovate or Betnovate are not for every problem and misuse can harm skin." },
  { myth: "Picking acne helps it heal faster.", fact: "Picking or squeezing acne makes scars worse." },
  { myth: "One visit should be enough.", fact: "Most results take time and a number of sessions." },
];

export const faqs = [
  { q: "Will it hurt?", a: "Most treatments cause little or mild discomfort. Numbing cream is used where needed, and Dr. Mehnaaz will tell you what to expect before starting." },
  { q: "Do you treat male and female patients?", a: "Yes. Male and female patients are both welcome at the clinic." },
  { q: "How many sessions will I need?", a: "It depends on your concern, skin type and how your skin responds. After examining you, Dr. Mehnaaz gives an honest estimate of sessions and timelines." },
  { q: "Will the problem come back?", a: "Some conditions, such as acne, melasma or hair fall, can return depending on hormones, sun exposure or lifestyle. We guide you on maintenance to keep results longer." },
  { q: "Is laser safe?", a: "Yes, when performed by a qualified doctor with the right settings for your skin. Laser does not cause cancer. Your suitability is checked during consultation." },
  { q: "What does the first consultation cost?", a: "Your first consultation is offered at a discount. Please confirm the exact fee with us on WhatsApp." },
  { q: "Where is the clinic and what are the timings?", a: `${ADDRESS}. Clinic timings: ${TIMINGS}.` },
];
