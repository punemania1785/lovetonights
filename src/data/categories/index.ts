import type { LocationPage } from "../locations/types";
import { airHostessCategory } from "./pages/air-hostess";
import { collegeCategory } from "./pages/college";
import { fullNightCategory } from "./pages/full-night";
import { hotelCategory } from "./pages/hotel";
import { housewifeCategory } from "./pages/housewife";
import { incallCategory } from "./pages/incall";
import { kannadaCategory } from "./pages/kannada";
import { massageCategory } from "./pages/massage";
import { modelCategory } from "./pages/model";
import { outcallCategory } from "./pages/outcall";
import { russianCategory } from "./pages/russian";
import { vipCategory } from "./pages/vip";

export const categories: LocationPage[] = [
  vipCategory,
  modelCategory,
  russianCategory,
  kannadaCategory,
  housewifeCategory,
  airHostessCategory,
  collegeCategory,
  fullNightCategory,
  hotelCategory,
  incallCategory,
  outcallCategory,
  massageCategory,
];

export const categoryCards = [
  {
    slug: "vip-call-girls-bangalore",
    title: "VIP Elite",
    desc: "Premium luxury companions",
    price: "6.0K",
  },
  {
    slug: "model-call-girls-bangalore",
    title: "Model Call Girls",
    desc: "Fashion-forward presence",
    price: "6.0K",
  },
  {
    slug: "russian-escorts-bangalore",
    title: "Russian Models",
    desc: "Exotic European beauty",
    price: "8.0K",
  },
  {
    slug: "kannada-call-girl",
    title: "Kannada Call Girls",
    desc: "Local language comfort",
    price: "3.5K",
  },
  {
    slug: "housewife-escorts-bangalore",
    title: "Elite Housewives",
    desc: "Sophisticated, mature companions",
    price: "3.5K",
  },
  {
    slug: "air-hostess-escorts-bangalore",
    title: "Air Hostess",
    desc: "Professional & elegant",
    price: "5.0K",
  },
  {
    slug: "college-girls-bangalore",
    title: "College Beauties",
    desc: "Youthful, vibrant companions",
    price: "3.5K",
  },
  {
    slug: "full-night-escort-bangalore",
    title: "Full Night Service",
    desc: "Overnight companionship",
    price: "12K",
  },
  {
    slug: "hotel-escort-service-bangalore",
    title: "Hotel Escorts",
    desc: "Discreet hotel visits",
    price: "3.5K",
  },
  {
    slug: "incall-escort-bangalore",
    title: "Incall Service",
    desc: "Visit private locations",
    price: "3.0K",
  },
  {
    slug: "outcall-escort-bangalore",
    title: "Outcall Service",
    desc: "We come to you",
    price: "3.0K",
  },
  {
    slug: "massage",
    title: "Massage Service",
    desc: "Relaxation & wellness",
    price: "3.0K",
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryPages() {
  return categories.filter((c) => c.type === "category");
}
