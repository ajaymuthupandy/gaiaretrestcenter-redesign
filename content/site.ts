export const site = {
  name: "Gaia Retreat Center",
  tagline: "Ubud, Bali",
  url: "https://www.gaiaretreatcenter.com",
  email: "gaiaretreatbali@gmail.com",
  whatsapp: "https://wa.link/r94i1m",
  address: ["Villa Gaia, Jl. Sriwedari No. 5", "Br. Tegallantang, Ubud", "Gianyar, Bali 80571, Indonesia"],
  directions: "Across the bridge linking Suweta St and Sri Wedari St, next to Muse Cafe.",
  villaMap: "https://www.google.com/maps?q=-8.494494588858762,115.26660882883607&z=16&output=embed",
  villaMapLink: "https://www.google.com/maps/search/?api=1&query=-8.494494588858762,115.26660882883607",
  clinicMap: "https://www.google.com/maps?q=-8.495234,115.253561&z=16&output=embed",
  social: {
    instagram: "https://www.instagram.com/gaiaretreatcenterinbali/",
    facebook: "https://www.facebook.com/GaiaRetreatCenter",
    tripadvisor: "https://www.tripadvisor.com/Hotel_Review-g297701-d2294354-Reviews-Villa_Gaia-Ubud_Bali.html",
    youtube: "https://www.youtube.com/playlist?list=PLd3S6fGW1QNRVQabI0s3L_ztpdMqNVXWp",
  },
  mailchimp:
    "https://gaiaretreatcenter.us17.list-manage.com/subscribe/post?u=c9c9aae341d50d4394e3ae2c4&id=40faff6933",
  forms: {
    detox: "https://gaiaretreatcenter.wufoo.com/forms/p1ehhp6i0mf8f56",
    tm: "https://gaiaretreatcenter.wufoo.com/forms/zanuwuj0rgn9c7",
    venue: "https://gaiaretreatcenter.wufoo.com/forms/qrxft311axhwrs",
  },
} as const;

export type NavItem = { label: string; href: string; image: string; children?: { label: string; href: string }[] };

export const nav: NavItem[] = [
  { label: "Home", href: "/", image: "yogagaiarc" },
  {
    label: "Signature Retreats",
    href: "/retreats",
    image: "4b8ca3148ca541bdadc687648eeff50a",
    children: [
      { label: "Detox & Yoga", href: "/retreats/detox" },
      { label: "Transcendental Meditation", href: "/retreats/transcendental-meditation" },
    ],
  },
  { label: "Upcoming Retreats", href: "/upcoming-retreats", image: "savasana-by-the-pool-bali" },
  {
    label: "Venue Rental",
    href: "/venue-rental",
    image: "yoga-mats-bolsters-laid-out-at-villa-gaia",
    children: [{ label: "Activities & Trips", href: "/activities" }],
  },
  { label: "Colonics & Massage", href: "/holistic-therapies", image: "bali-gh-fb-banner" },
  { label: "Rooms", href: "/rooms", image: "masterbedroom-2-dbl-beds-superior-room" },
  { label: "Team Gaia", href: "/team", image: "team-gaia-retreat-bali-staff-1" },
  { label: "Past Retreats", href: "/past-retreats", image: "betsy-hanson-nourish-you-singing-retreat-villa-gaia-bali-10" },
  { label: "Contact", href: "/contact", image: "pool-view-aerial-shot" },
];

export const footerLinks = [
  { label: "Detox & Yoga", href: "/retreats/detox" },
  { label: "Transcendental Meditation", href: "/retreats/transcendental-meditation" },
  { label: "Upcoming Retreats", href: "/upcoming-retreats" },
  { label: "Venue Rental", href: "/venue-rental" },
  { label: "Activities & Trips", href: "/activities" },
  { label: "Colonics & Massage", href: "/holistic-therapies" },
  { label: "Rooms", href: "/rooms" },
  { label: "Team Gaia", href: "/team" },
  { label: "Past Retreats", href: "/past-retreats" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Contact & Location", href: "/contact" },
];
