import { siteConfig } from "@/data/site";

export default function FloatingButtons() {
  return (
    <>
      {/* Desktop floating buttons */}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 md:flex">
        <a
          href={siteConfig.social.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp ${siteConfig.phone}`}
          className="group flex items-center gap-2 rounded-full bg-[#25D366] py-2 pl-4 pr-2 text-white shadow-lg transition hover:scale-[1.03] hover:shadow-xl animate-float"
        >
          <span className="text-sm font-semibold">WhatsApp {siteConfig.phone}</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-xl">
            💬
          </span>
        </a>
        <a
          href={siteConfig.social.tel}
          aria-label={`Call ${siteConfig.phone}`}
          className="group flex items-center gap-2 rounded-full bg-gold py-2 pl-4 pr-2 text-dark-950 shadow-gold transition hover:scale-[1.03]"
        >
          <span className="text-sm font-bold">Call {siteConfig.phone}</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-dark-950/10 text-xl">
            📞
          </span>
        </a>
      </div>

      {/* Mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-dark-950/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-lg md:hidden">
        <div className="mx-auto flex max-w-lg gap-3">
          <a href={siteConfig.social.tel} className="btn-primary flex-1 !py-3 text-sm">
            📞 {siteConfig.phone}
          </a>
          <a
            href={siteConfig.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp flex-1 !py-3 text-sm"
          >
            💬 WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
