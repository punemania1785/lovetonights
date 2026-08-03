export type PricingTier = {
  oneHour: number;
  twoHours: number;
  fullNight: number;
};

export type PriceRow = {
  name: string;
  slug?: string;
  oneHour: number;
  twoHours: number;
  fullNight: number;
  note?: string;
};

export const pricingTable: PriceRow[] = [
  {
    name: "Standard Escort",
    slug: "/locations",
    oneHour: 3000,
    twoHours: 5000,
    fullNight: 12000,
  },
  {
    name: "Housewife Escorts",
    slug: "/locations/housewife-escorts-bangalore",
    oneHour: 3500,
    twoHours: 6000,
    fullNight: 14000,
  },
  {
    name: "College Girls",
    slug: "/locations/college-girls-bangalore",
    oneHour: 3500,
    twoHours: 6000,
    fullNight: 14000,
  },
  {
    name: "Kannada Call Girl",
    slug: "/locations/kannada-call-girl",
    oneHour: 3500,
    twoHours: 6000,
    fullNight: 15000,
  },
  {
    name: "Air Hostess Escorts",
    slug: "/locations/air-hostess-escorts-bangalore",
    oneHour: 5000,
    twoHours: 9000,
    fullNight: 18000,
  },
  {
    name: "VIP Model Escorts",
    slug: "/locations/vip-call-girls-bangalore",
    oneHour: 6000,
    twoHours: 10000,
    fullNight: 25000,
  },
  {
    name: "Model Call Girls",
    slug: "/locations/model-call-girls-bangalore",
    oneHour: 6000,
    twoHours: 10000,
    fullNight: 25000,
  },
  {
    name: "Russian Escorts",
    slug: "/locations/russian-escorts-bangalore",
    oneHour: 8000,
    twoHours: 15000,
    fullNight: 30000,
  },
  {
    name: "Hotel Visit (any hotel)",
    slug: "/locations/hotel-escort-service-bangalore",
    oneHour: 3500,
    twoHours: 5500,
    fullNight: 12000,
    note: "Standard rate + ₹500 hotel fee (full night included)",
  },
  {
    name: "Massage Service",
    slug: "/locations/massage",
    oneHour: 3000,
    twoHours: 5000,
    fullNight: 10000,
  },
  {
    name: "Full Night Escort",
    slug: "/locations/full-night-escort-bangalore",
    oneHour: 0,
    twoHours: 0,
    fullNight: 12000,
    note: "From ₹12,000 — VIP from ₹25,000",
  },
];

export const pricingNotes = [
  "All rates are fixed and inclusive — no hidden charges.",
  "Cash payment preferred. Pay only after companion arrives.",
  "No advance payment or registration fee required.",
  "Hotel visits available at all Bangalore hotels (+₹500).",
  "Full night typically covers 10 PM – 6 AM (8 hours).",
  "Rates may vary for festival/peak nights — confirm on call.",
];
