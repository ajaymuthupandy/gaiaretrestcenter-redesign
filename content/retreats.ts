// Detox & Yoga Retreat — prices in IDR (USD), from the original site.
export type Tier = "standard" | "deluxe" | "superior";
export const tierLabel: Record<Tier, string> = {
  standard: "Standard",
  deluxe: "Deluxe",
  superior: "Superior Master",
};

type Price = { idr: number; usd: number };
export type DetoxPackage = {
  days: 3 | 5 | 7 | 10;
  image: string;
  book: string;
  yoga: number;
  colonics: number;
  sauna: string;
  compress: number;
  treatments: string[];
  private: Record<Tier, Price>;
  shared: Record<Tier, Price & { ppUsd: number }>;
};

export const detoxPackages: DetoxPackage[] = [
  {
    days: 3,
    image: "coconut-water-in-bali-villa-gaia-retreat",
    book: "https://www.wetravel.com/trips/3-day-3-night-detox-yoga-retreat-pt-gaia-retreat-center-2705603940",
    yoga: 2,
    colonics: 1,
    sauna: "2× daily",
    compress: 1,
    treatments: ["Balinese massage", "Abdominal massage"],
    private: {
      standard: { idr: 15_300_000, usd: 900 },
      deluxe: { idr: 18_700_000, usd: 1_100 },
      superior: { idr: 23_800_000, usd: 1_400 },
    },
    shared: {
      standard: { idr: 26_520_000, usd: 1_560, ppUsd: 780 },
      deluxe: { idr: 32_300_000, usd: 1_900, ppUsd: 950 },
      superior: { idr: 42_500_000, usd: 2_500, ppUsd: 1_250 },
    },
  },
  {
    days: 5,
    image: "screenshot-2026-01-09-at-7-55-19-a-m",
    book: "https://www.wetravel.com/trips/5-day-5-night-detox-yoga-retreat-pt-gaia-retreat-center-8480584718",
    yoga: 4,
    colonics: 2,
    sauna: "2× daily",
    compress: 2,
    treatments: ["3 one-hour massages + body scrub", "Abdominal massage", "Reflexology", "Facial", "Jamu & juice demo", "Ubud tour"],
    private: {
      standard: { idr: 23_800_000, usd: 1_400 },
      deluxe: { idr: 27_200_000, usd: 1_600 },
      superior: { idr: 39_100_000, usd: 2_300 },
    },
    shared: {
      standard: { idr: 40_800_000, usd: 2_400, ppUsd: 1_200 },
      deluxe: { idr: 45_900_000, usd: 2_700, ppUsd: 1_350 },
      superior: { idr: 71_400_000, usd: 4_200, ppUsd: 2_100 },
    },
  },
  {
    days: 7,
    image: "breathing-exercises-bali-gaia-retreat-center",
    book: "https://www.wetravel.com/trips/7-day-7-night-detox-yoga-retreat-pt-gaia-retreat-center-8844696147",
    yoga: 6,
    colonics: 3,
    sauna: "2× daily",
    compress: 3,
    treatments: ["Everything in 5 days", "Hot stone massage", "Sound healing, Pyramids of Chi", "Nadis herbal workshop", "Tirta Empul purification", "Gamelan evening"],
    private: {
      standard: { idr: 35_700_000, usd: 2_100 },
      deluxe: { idr: 39_100_000, usd: 2_300 },
      superior: { idr: 51_000_000, usd: 3_000 },
    },
    shared: {
      standard: { idr: 61_880_000, usd: 3_640, ppUsd: 1_820 },
      deluxe: { idr: 66_300_000, usd: 3_900, ppUsd: 1_950 },
      superior: { idr: 84_150_000, usd: 4_950, ppUsd: 2_475 },
    },
  },
  {
    days: 10,
    image: "villa-gaia-bali-pool-2",
    book: "https://www.wetravel.com/trips/10-day-10-night-detox-yoga-retreat-pt-gaia-retreat-center-9014046854",
    yoga: 9,
    colonics: 4,
    sauna: "Unlimited",
    compress: 6,
    treatments: ["Everything in 7 days", "3 massages + 2 body scrubs", "2 facials"],
    private: {
      standard: { idr: 45_900_000, usd: 2_700 },
      deluxe: { idr: 54_400_000, usd: 3_200 },
      superior: { idr: 78_200_000, usd: 4_600 },
    },
    shared: {
      standard: { idr: 78_200_000, usd: 4_600, ppUsd: 2_300 },
      deluxe: { idr: 91_800_000, usd: 5_400, ppUsd: 2_700 },
      superior: { idr: 142_800_000, usd: 8_400, ppUsd: 4_200 },
    },
  },
];

export const detoxIncluded = [
  "Return airport or hotel transfer",
  "Accommodation in your chosen room",
  "Red & green juices, jamu, coconut water, dinner soup",
  "Daily probiotic, clay & psyllium cleanse drink",
  "Ginger-lemongrass tea all day",
  "Gaia organic gift products",
];

export const cleanses = [
  {
    name: "Deep Cleanse",
    line: "Liquid only — cold-pressed juices, broths and soups to give digestion a full rest.",
    image: "4b8ca3148ca541bdadc687648eeff50a",
  },
  {
    name: "Light Cleanse",
    line: "Living foods — juices, soups, plant-based meals, raw salads, nuts and seeds.",
    image: "villa-gaia-retreat-center-lunch-bali",
  },
];

export const detoxGuidance = [
  {
    title: "Before you arrive",
    points: [
      "5–7 days before: cut meat, dairy, wheat, caffeine and sugar.",
      "Increase water intake and favour fruit, vegetables and salads.",
    ],
  },
  {
    title: "What to expect",
    points: [
      "Energy dips and mild healing reactions are normal in the first days.",
      "Drink at least 3 litres of water a day.",
      "Guests typically release 2–5 kg over 7 days.",
    ],
  },
  {
    title: "Medical note",
    points: [
      "Juice fasting is not advised with heart conditions, diabetes or cancer, or during pregnancy and lactation.",
      "Please consult your doctor if you are unsure.",
    ],
  },
  {
    title: "Good to know",
    points: [
      "Check-in 2:00 PM, check-out 12:00 PM. Arrive any day with advance notice.",
      "Transfers on check-in and check-out days only.",
      "16% tax & service added. Final amounts may vary with the exchange rate.",
      "Add Transcendental Meditation: USD 850 / IDR 13,600,000.",
    ],
  },
];

// Titles shortened from each video's YouTube title.
export const detoxVideos = [
  { id: "bnvwsgyg_fA", title: "Veronique Marland · 10-day detox" },
  { id: "0FchuM48fUw", title: "Laura Antonia · Detox testimonial" },
  { id: "Y6KXHxKrlhs", title: "Marina Judd · Detox & TM" },
  { id: "BaXD-xLH0zA", title: "Hilde Marais · Detox testimonial" },
];
export const detoxTestimonials = [
  "sandra-schulze-detozx",
  "shirin-ozcu-the-heart-therapies-villa-gaia-detox-retreat-review",
  "yogi-times-review-for-villa-gaia-bali-detox-retreat",
];

// Transcendental Meditation Retreat
export const tmRates = [
  { room: "Deluxe", type: "Single", idr: 31_110_000, usd: 1_830 },
  { room: "Deluxe", type: "Shared", idr: 57_630_000, usd: 3_390, ppUsd: 1_695 },
  { room: "Superior Master", type: "Single", idr: 36_210_000, usd: 2_130 },
  { room: "Superior Master", type: "Shared", idr: 67_490_000, usd: 3_970, ppUsd: 1_985 },
];

export const tmStructure = [
  { day: "Day 1", text: "Introductory lecture" },
  { day: "Day 2", text: "Personal instruction & your mantra" },
  { day: "Days 3–5", text: "60–90 min theory + 20 min practice" },
  { day: "Day 6", text: "Final meals, check out any time" },
];

export const tmSchedule = [
  { time: "07:30", text: "Tea & meditation" },
  { time: "08:00", text: "Breakfast" },
  { time: "09:15", text: "Yoga (3 sessions)" },
  { time: "10:15", text: "Free time · Tirta Empul trip" },
  { time: "11:00", text: "Sound healing, Pyramids of Chi" },
  { time: "12:00", text: "Lunch" },
  { time: "14:00", text: "TM session" },
  { time: "16:00", text: "Daily massage" },
  { time: "18:00", text: "Dinner" },
  { time: "19:00", text: "Gamelan evening (once)" },
];

export const tmTeacher = {
  name: "I Wayan Sutrisna",
  image: "wayan-tm",
  facts: ["Born in Bali, 1973", "Practising TM since 2002", "Teacher Training, Thailand 2006", "Next Generation Course with Dr Tony Nader"],
};

export const tmNotes = [
  "Check-in 2:00 PM · check-out any time on day 6",
  "Airport transfers included",
  "21% tax & service · USD 40 international bank fee",
  "Extend with a 3-day detox: USD 600",
];

export const tmVideos = [
  { id: "uP2gLEDl7jI", title: "How Transcendental Meditation works" },
  { id: "lkNihYbw458", title: "Claudia Mason · Strength in stillness" },
  { id: "34Y99b6WadQ", title: "Norman Rosenthal · Meditation at work" },
  { id: "FhcFnchZ60c", title: "Maharishi · Eliminating stress" },
];
export const tmTestimonials = [
  "dana-abou-zeki-tm-testimonial-gaia-retreat-center-bali",
  "tom-brennan-tm-retreat-testimonial-gaia-retreat-center",
  "fabio-transcendental-meditation-retreat-in-bali-villa-gaia",
];

export const fmtIdr = (n: number) => `IDR ${n.toLocaleString("en-US")}`;
export const fmtUsd = (n: number) => `USD ${n.toLocaleString("en-US")}`;
