import type { LocationPage } from "./types";
import { banashankariLocation } from "./pages/banashankari";
import { bannerghattaRoadLocation } from "./pages/bannerghatta-road";
import { basavanagudiLocation } from "./pages/basavanagudi";
import { bellandurLocation } from "./pages/bellandur";
import { brigadeRoadLocation } from "./pages/brigade-road";
import { btmLayoutLocation } from "./pages/btm-layout";
import { electronicCityLocation } from "./pages/electronic-city";
import { frazerTownLocation } from "./pages/frazer-town";
import { hebbalLocation } from "./pages/hebbal";
import { hsrLayoutLocation } from "./pages/hsr-layout";
import { indiranagarLocation } from "./pages/indiranagar";
import { jayanagarLocation } from "./pages/jayanagar";
import { jpNagarLocation } from "./pages/jp-nagar";
import { kadubeesanahalliLocation } from "./pages/kadubeesanahalli";
import { koramangalaLocation } from "./pages/koramangala";
import { malleshwaramLocation } from "./pages/malleshwaram";
import { manyataTechParkLocation } from "./pages/manyata-tech-park";
import { marathahalliLocation } from "./pages/marathahalli";
import { mgRoadLocation } from "./pages/mg-road";
import { outerRingRoadLocation } from "./pages/outer-ring-road";
import { rajajinagarLocation } from "./pages/rajajinagar";
import { richmondTownLocation } from "./pages/richmond-town";
import { rtNagarLocation } from "./pages/rt-nagar";
import { sarjapurLocation } from "./pages/sarjapur";
import { silkBoardLocation } from "./pages/silk-board";
import { ubCityLocation } from "./pages/ub-city";
import { vijayanagarLocation } from "./pages/vijayanagar";
import { whitefieldLocation } from "./pages/whitefield";
import { yelahankaLocation } from "./pages/yelahanka";

export type { LocationPage, LocationFaq, LocationReview } from "./types";

export const locations: LocationPage[] = [
  koramangalaLocation,
  indiranagarLocation,
  whitefieldLocation,
  mgRoadLocation,
  electronicCityLocation,
  hsrLayoutLocation,
  btmLayoutLocation,
  marathahalliLocation,
  manyataTechParkLocation,
  jayanagarLocation,
  jpNagarLocation,
  bellandurLocation,
  sarjapurLocation,
  hebbalLocation,
  yelahankaLocation,
  banashankariLocation,
  rajajinagarLocation,
  malleshwaramLocation,
  basavanagudiLocation,
  richmondTownLocation,
  ubCityLocation,
  brigadeRoadLocation,
  silkBoardLocation,
  kadubeesanahalliLocation,
  outerRingRoadLocation,
  bannerghattaRoadLocation,
  rtNagarLocation,
  vijayanagarLocation,
  frazerTownLocation,
];

export function getLocationBySlug(slug: string) {
  return locations.find((l) => l.slug === slug);
}

export function getLocationPages() {
  return locations.filter((l) => l.type === "location");
}

export function getRelatedLocations(slugs: string[]) {
  return locations.filter((l) => slugs.includes(l.slug));
}
