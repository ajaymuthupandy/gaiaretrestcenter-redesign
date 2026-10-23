export type Room = { name: string; category: string; floor: string; features: string[]; images: string[] };

export const rooms: Room[] = [
  {
    name: "Master Bedroom",
    category: "Superior",
    floor: "Second floor",
    features: ["Large balcony over the rice fields", "Dressing room & double sinks", "Indoor jacuzzi tub & outdoor shower", "4 twins or 2 queens"],
    images: ["masterbedroom-2-dbl-beds-superior-room", "masterbedroom-balcony", "masterbedroom-bathroom", "masterbedroom-4-single-beds-superior-room"],
  },
  {
    name: "Terrace Suite",
    category: "Deluxe",
    floor: "Second floor",
    features: ["Private balcony", "Semi-attached private bathroom", "2 twins or 1 queen"],
    images: ["terrace-suite-dbl-bed-5", "terrace-suite-balcony-deluxe", "terrace-suite-deluxe-balcony-3", "terrace-suite-bathroom-1"],
  },
  {
    name: "Four Seasons",
    category: "Deluxe",
    floor: "Ground floor",
    features: ["Dressing room", "Indoor tub & outdoor shower", "Side view of the pool"],
    images: ["four-seasons-double-bed", "a7302538", "four-seasons-double-bed-2", "a7302552"],
  },
  {
    name: "Garden Room",
    category: "Deluxe",
    floor: "Private cottage",
    features: ["Separate garden cottage", "Open-air bathtub & shower"],
    images: ["garden-room-double-bed", "garden-room-bathtub-outdoors-1-villa-gaia-ubud", "garden-room-2-single-beds-1-villa-gaia-ubud", "garden-room-bathtub-sinks-1-villa-gaia-ubud"],
  },
  {
    name: "Bamboo Room",
    category: "Deluxe",
    floor: "Ground floor",
    features: ["Wardrobe & writing desk", "Open-sky shower"],
    images: ["villa-gaia-82", "bamboo-standing-shower", "bamboo-room-2-twin-beds", "bamboo-room-gaia-retreat-center-bali"],
  },
  {
    name: "Lotus 1 & 2",
    category: "Standard",
    floor: "Garden facing",
    features: ["Two semi-attached rooms", "Private bathroom each", "2 desks & 2 wardrobes"],
    images: ["lotus-room-2-single-beds-1-villa-gaia-ubud-bali", "lotus-room-study-desk-1-villa-gaia-ubud-bali", "lotus-room-indoor-bathroom-1-villa-gaia-ubud-bali", "lotus-room-indoor-bathroom-2-villa-gaia-ubud-bali"],
  },
  {
    name: "Terrace Garden",
    category: "Budget",
    floor: "Second floor",
    features: ["Shares bathrooms downstairs & by the pool", "Ideal for facilitators"],
    images: ["terrace-garden-3-dbl-bed", "terrace-garden-desk-wardrobes"],
  },
];

export const team = [
  { name: "Agung Ita", role: "Retreat Coordinator & Operations", image: "agung-gaia-retreat-center-ubud-bali" },
  { name: "Koming Srinadi", role: "Head Chef", image: "koming-chef-gaia-retreat-center-ubud-bali" },
  { name: "Made Surmini", role: "Head Chef", image: "made-chef-gaia-retreat-center-ubud-bali" },
  { name: "Komang Sudika", role: "Massage Therapist", image: "komang-therapist-gaia-retreat-center-ubud-bali" },
  { name: "Wayan", role: "Housekeeping", image: "wayan-chef-gaia-retreat-center-ubud-bali" },
  { name: "Wayan", role: "Housekeeping", image: "wayan-little-gaia-retreat-center-ubud-bali" },
  { name: "Kadek Alon", role: "Transport & Maintenance", image: "kadek-alon-gaia-retreat-center-ubud-bali" },
  { name: "Gus'Dek", role: "Driver", image: "gus-dek-driver-gaia-retreat-center-ubud-bali" },
];

export const therapies = [
  { name: "Colonic Hydrotherapy", time: "45–60 min", price: "1,125,000" },
  { name: "Balinese Massage", time: "60 / 90 min", price: "250,000 / 350,000" },
  { name: "Hot Stone Massage", time: "60 / 90 min", price: "250,000 / 350,000" },
  { name: "Lomi Lomi", time: "60 / 90 min", price: "250,000 / 350,000" },
  { name: "Aromatherapy", time: "60 / 90 min", price: "250,000 / 350,000" },
  { name: "Deep Tissue", time: "60 min", price: "250,000" },
  { name: "Head, Neck & Shoulder", time: "60 min", price: "250,000" },
  { name: "Lymphatic Drainage", time: "90 min", price: "600,000" },
  { name: "Far Infrared Sauna", time: "15 / 30 min", price: "100,000 / 150,000" },
];

export const spaPackage = {
  name: "Wellness & Detox Spa Package",
  days: 5,
  price: "USD 320",
  was: "USD 500",
  includes: ["Daily juices, soup & coconut water delivered", "1 float tank session", "1 infrared sauna", "1 colonic", "1 lymphatic massage", "Eco gift products"],
};

export const colonicFaq = [
  {
    title: "Who performs the colonics?",
    text: "Two registered nurses with midwifery diplomas, at the Gaia Holistic clinic in Ubud town — about 10 minutes from the villa.",
  },
  {
    title: "How does it work?",
    text: "A closed system gently flushes the colon with around 42 litres of water over 45–60 minutes.",
  },
  {
    title: "How many sessions?",
    text: "A series of three to four sessions is recommended, ideally alongside a juice or light cleanse.",
  },
  {
    title: "Before & after",
    text: "Eat lightly before your session and follow the pre- and post-care advice your nurse gives you.",
  },
];

export const activities = [
  { name: "Canang Sari Flower Offering", detail: "45–60 min class at the villa", price: "IDR 100,000", image: "canang-sari-flower-offering-class-by-devi-and-daisy-gaia-retreat-center-in-ubud-" },
  { name: "Tirta Empul Holy Spring", detail: "Water purification temple", price: "IDR 50,000", image: "holy-water-tirta-empul" },
  { name: "Gunung Kawi Temples", detail: "20–30 min drive · 1.5–2 hours", price: "IDR 50,000", image: "guning-kawi-tour-gaia-retreat-center-bali" },
  { name: "Sacred Monkey Forest", detail: "15 min away · about 2 hours", price: "IDR 80,000", image: "tampak-siring-bali" },
  { name: "Tegenungan Waterfall", detail: "20 min away · about 3 hours", price: "IDR 15,000 + donation", image: "waterfalls-and-rivers-in-bali" },
  { name: "Kecak Fire & Trance Dance", detail: "Evening · leave before 7 PM", price: "IDR 100,000", image: "offerings-puja-statue-bali" },
];

export const venueFacts = [
  { value: "8", label: "Bedrooms" },
  { value: "16–18", label: "Guests" },
  { value: "60", label: "Seated lecture" },
  { value: "30", label: "Yoga mats" },
  { value: "2", label: "Kitchens" },
  { value: "12", label: "Pool loungers" },
];

export const venueIncluded = [
  "Exclusive use of the whole villa",
  "Breakfast daily",
  "Welcome flower mandala & natural soaps",
  "Daily housekeeping & 24-hour security",
  "Wi-Fi, water, tea & Balinese coffee",
  "Pool, infrared sauna & hot tub",
  "Yoga props, whiteboard & projection TV",
  "Free 1-hour massage per retreat leader",
  "Airport / hotel transfers — 4 cars each way",
  "One free excursion: Tegenungan, Tirta Empul, Gunung Kawi or Kecak",
];

export const venueExtras = [
  { name: "Lunch & dinner", value: "Plant-based specialists, all diets catered" },
  { name: "Massage", value: "USD 15 / hour" },
  { name: "Colonics", value: "USD 50 / hour" },
  { name: "Car & driver", value: "USD 40 / day + petrol" },
  { name: "Extra car", value: "USD 30" },
  { name: "Off-site guests", value: "USD 15 / day" },
];

export const venueTestimonials = [
  "naima-woodson-review-villa-gaia-ubud-bali",
  "melissa-ghattas-review-5-elements-retreat",
  "uma-spender-testimonial",
  "david-magone-testimonial",
  "mary-jelkovsky-villa-gaia-retreat-bali",
  "ksenia-villa-gaia-retreat-ubud-bali-review",
  "dina-review-villa-gaia-bali",
  "serge-300hr-ytt-testimonial-bali",
];

export const facilitators = [
  "Liana Jabs",
  "Serge Berliawsky",
  "Melissa Ghattas",
  "Erika & Hamish Cramer",
  "Joy & Ricardo Martin",
  "Naima Woodson",
  "Morgan Webert",
  "Two Rivers",
  "Iman El Sherbiny",
  "David Magone",
  "Jeremiah Abrams",
  "Elaina Love",
  "Sayuri Tanaka",
  "Mark Robberds",
  "Clayton Horton",
  "Betsy Hanson",
  "Felicia Cox",
  "Trent Banyan",
  "Monika Balicka",
];

export const venueVideos = ["TC1vpnroZjw", "q1E0EAs1rXI", "6w13JMzEeiM", "mVHTN2HGyfU"];

/** Hosted retreats. `start`/`end` are ISO dates; past ones are hidden at render time. */
export const upcoming: { title: string; dates: string; start: string; end: string; length: string; includes: string[]; link: string; image: string; alt: string }[] = [
  {
    title: "Shiva Yoga Summer Retreat",
    dates: "7 – 14 June 2025",
    start: "2025-06-07",
    end: "2025-06-14",
    length: "7 days / 7 nights",
    includes: ["3 meals daily", "Daily yoga programme", "Three 90-min massages", "Tirta Empul visit"],
    link: "https://shivayogapractice.com/pages/upcoming-retreat",
    image: "unsplash-image-2wltwzlnrc",
    alt: "Terraced rice fields and coconut palms near Ubud",
  },
  {
    title: "Reignite Your Spirit",
    dates: "25 Sep – 1 Oct 2025",
    start: "2025-09-25",
    end: "2025-10-01",
    length: "Women only · with Renee & Gabby",
    includes: ["Daily yoga & meditation", "3 workshops & sound healing", "Water temple & massage", "3 meals daily & transfers"],
    link: "https://www.wellnessfromwithin.au/bali",
    image: "savasana-by-the-pool-bali",
    alt: "Guests resting in savasana in the open-air yoga shala",
  },
];
