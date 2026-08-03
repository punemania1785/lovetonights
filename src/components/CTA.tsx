import { siteConfig } from "@/data/site";

export default function CTA({
  title = "Book Bangalore Call Girls with Love To Nights",
  subtitle = `Call or WhatsApp ${siteConfig.phone} for verified escorts in 30–45 minutes. No advance payment. Available 24/7.`,
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="section-pad">
      <div className="container-main">
        <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-br from-dark-800 via-dark-900 to-dark-950 px-6 py-12 text-center sm:px-12">
          <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-pink-deep/10 blur-3xl" />
          <h2 className="relative text-3xl font-bold text-white sm:text-4xl">{title}</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-white/55">{subtitle}</p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={siteConfig.social.tel} className="btn-primary min-w-[200px]">
              📞 Call {siteConfig.phone}
            </a>
            <a
              href={siteConfig.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp min-w-[200px]"
            >
              💬 WhatsApp {siteConfig.phone}
            </a>
          </div>
          <p className="relative mt-4 text-xs text-white/35">
            Available 24/7 · From {siteConfig.startingPriceDisplay} · 18+ only ·{" "}
            {siteConfig.claims.join(" · ")}
          </p>
        </div>
      </div>
    </section>
  );
}
