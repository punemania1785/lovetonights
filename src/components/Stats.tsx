import { siteConfig } from "@/data/site";

export default function Stats() {
  const items = [
    { value: siteConfig.stats.years, label: "Years Experience" },
    { value: siteConfig.stats.profiles, label: "Verified Profiles" },
    { value: siteConfig.stats.clients, label: "Happy Clients" },
    { value: `${siteConfig.stats.rating}★`, label: "Client Rating" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="text-center">
          <p className="font-display text-4xl font-bold text-gradient-gold sm:text-5xl">
            {item.value}
          </p>
          <p className="mt-1 text-sm text-white/50">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
