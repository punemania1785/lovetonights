import Link from "next/link";

type Tag = {
  label: string;
  href: string;
};

/**
 * Popular SEO tags with internal links where a relevant page exists.
 * Unmatched generic tags fall back to homepage or locations index.
 */
export const popularTags: Tag[] = [
  { label: "Love To Nights", href: "/" },
  { label: "Bangalore Call Girls", href: "/" },
  { label: "Escort Service Bangalore", href: "/" },
  { label: "Call Girls in Bangalore", href: "/" },
  { label: "Call Girls", href: "/" },
  { label: "Call Girl", href: "/" },
  { label: "Call Girl Service", href: "/" },
  { label: "Call Girl in Bangalore", href: "/" },
  { label: "Bangalore Call Girl", href: "/" },
  { label: "Call Girl Service in Bangalore", href: "/" },
  { label: "Call Girls Service in Bangalore", href: "/" },
  { label: "Bangalore Call Girls Service", href: "/" },
  { label: "Bangalore Call Girl Service", href: "/" },
  { label: "Call Girl Near Me", href: "/locations" },
  { label: "Call Girls Near Me", href: "/locations" },
  {
    label: "Independent Call Girls in Bangalore",
    href: "/locations/outcall-escort-bangalore",
  },
  {
    label: "Bangalore Independent Call Girls",
    href: "/locations/outcall-escort-bangalore",
  },
  {
    label: "Model Call Girls in Bangalore",
    href: "/locations/model-call-girls-bangalore",
  },
  {
    label: "Bangalore Model Call Girls",
    href: "/locations/model-call-girls-bangalore",
  },
  {
    label: "Model Call Girls Bangalore",
    href: "/locations/model-call-girls-bangalore",
  },
  {
    label: "VIP Call Girls in Bangalore",
    href: "/locations/vip-call-girls-bangalore",
  },
  {
    label: "Bangalore VIP Call Girls",
    href: "/locations/vip-call-girls-bangalore",
  },
  {
    label: "Royal Call Girls in Bangalore",
    href: "/locations/vip-call-girls-bangalore",
  },
  {
    label: "Bangalore Royal Call Girls",
    href: "/locations/vip-call-girls-bangalore",
  },
  {
    label: "Russian Call Girls in Bangalore",
    href: "/locations/russian-escorts-bangalore",
  },
  {
    label: "Bangalore Russian Call Girls",
    href: "/locations/russian-escorts-bangalore",
  },
  {
    label: "Foreign Call Girls in Bangalore",
    href: "/locations/russian-escorts-bangalore",
  },
  { label: "Female Call Girls in Bangalore", href: "/" },
  { label: "Bangalore Female Call Girls", href: "/" },
  {
    label: "Housewife Call Girls in Bangalore",
    href: "/locations/housewife-escorts-bangalore",
  },
  { label: "Cheap Call Girls in Bangalore", href: "/pricing" },
  { label: "Bangalore Cheap Call Girls", href: "/pricing" },
  {
    label: "Hotel Call Girls in Bangalore",
    href: "/locations/hotel-escort-service-bangalore",
  },
  { label: "Call Girls Number Bangalore", href: "/contact" },
  { label: "Bangalore Call Girl Number", href: "/contact" },
  { label: "Call Girl Contact Number Bangalore", href: "/contact" },
  { label: "Bangalore Call Girls Agency", href: "/about" },
  { label: "Bangalore Call Girl Agency", href: "/about" },
  { label: "Sexy Call Girls", href: "/" },
  { label: "Sex Girl Bangalore", href: "/" },
  { label: "Bangalore Sex Girl", href: "/" },
  { label: "Bangalore Sex Call Girls", href: "/" },
  { label: "Female Call Girl Bangalore", href: "/" },
  { label: "Call Girls Girls Bangalore", href: "/" },
  { label: "Best Call Girls in Bangalore", href: "/" },
  { label: "Bangalore Call Girls Services", href: "/" },
  { label: "Call Girls Service Bangalore", href: "/" },
  {
    label: "Independent Call Girl Service Bangalore",
    href: "/locations/outcall-escort-bangalore",
  },
  {
    label: "Russian Call Girls Bangalore",
    href: "/locations/russian-escorts-bangalore",
  },
  {
    label: "VIP Call Girls Bangalore",
    href: "/locations/vip-call-girls-bangalore",
  },
  {
    label: "Royal Call Girls Bangalore",
    href: "/locations/vip-call-girls-bangalore",
  },
  { label: "Cheap Female Call Girls in Bangalore", href: "/pricing" },
  {
    label: "Model Call Girls Bangalore",
    href: "/locations/model-call-girls-bangalore",
  },
  {
    label: "Foreign Call Girls Bangalore",
    href: "/locations/russian-escorts-bangalore",
  },
  { label: "Call Girl Girl", href: "/" },
  { label: "Call Girls Girl", href: "/" },
  { label: "Call Girls Girls", href: "/" },
  { label: "Bangalore Call Girls Girls", href: "/" },
  { label: "Call Girl Service Near Me", href: "/locations" },
  { label: "Call Girls in Bangalore Female", href: "/" },
  { label: "Bangalore Call Girls Female", href: "/" },
  { label: "Call Girls of Bangalore", href: "/" },
  { label: "कॉल गर्ल लिस्ट Bangalore", href: "/locations" },
  { label: "Call Girls Bangalore", href: "/" },
  { label: "Best Call Girl Service in Bangalore", href: "/" },
  { label: "Escort Service in Bangalore", href: "/" },
  { label: "Bangalore Call Girl Service", href: "/" },
  { label: "Bangalore call girls", href: "/" },
  { label: "Bangalore Escort call girls", href: "/" },
  { label: "Escort girl in Bangalore", href: "/" },
  { label: "Call girls in Bangalore", href: "/" },
  {
    label: "Vip call girls in Bangalore",
    href: "/locations/vip-call-girls-bangalore",
  },
  { label: "Bangalore Call Girl", href: "/" },
  { label: "Escort service Bangalore", href: "/" },
  { label: "Bangalore escort service", href: "/" },
];

export default function PopularTags() {
  return (
    <section
      aria-labelledby="popular-tags-heading"
      className="border-t border-white/5 bg-dark-900/80 pb-8 pt-12 sm:pb-10 sm:pt-14"
    >
      <div className="container-main">
        <h2
          id="popular-tags-heading"
          className="mb-6 text-center font-display text-2xl font-bold tracking-wide text-white sm:mb-8 sm:text-3xl"
        >
          <span className="bg-gradient-to-r from-gold-light via-gold to-pink-soft bg-clip-text text-transparent">
            Popular Tags
          </span>
        </h2>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5">
          {popularTags.map((tag, index) => (
            <Link
              key={`${tag.label}-${index}`}
              href={tag.href}
              className="rounded-full border border-white/10 bg-dark-700/80 px-3 py-1.5 text-xs text-white/65 transition-all duration-200 hover:border-gold/40 hover:bg-gold/10 hover:text-gold sm:px-3.5 sm:py-1.5 sm:text-[13px]"
            >
              {tag.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
