export type LocationReview = {
  name: string;
  rating: number;
  text: string;
  date: string;
  keyword: string;
};

export type LocationFaq = { question: string; answer: string };

export type LocationPage = {
  slug: string;
  name: string;
  shortName: string;
  type: "location" | "category";
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  startingPrice: number;
  blurb: string;
  /** Long-form SEO body. Use blank-line paragraphs and ## / ### headings. */
  description: string;
  whyChoose: string[];
  highlights: string[];
  /** Local landmarks — required for location pages, optional for category pages */
  landmarks?: string[];
  nearbySlugs: string[];
  categorySlugs?: string[];
  faqs: LocationFaq[];
  reviews: LocationReview[];
};
