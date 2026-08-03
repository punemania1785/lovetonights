import { siteConfig } from "@/data/site";

export default function HowItWorks() {
  return (
    <section className="section-pad bg-dark-900/50">
      <div className="container-main">
        <p className="mb-2 text-center text-sm font-semibold uppercase tracking-widest text-gold">
          Simple Process
        </p>
        <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">
          How Love To Nights Works
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-white/50">
          Four clear steps from first call to a verified companion at your door — usually within
          30–45 minutes across Bangalore.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.howItWorks.map((step) => (
            <div key={step.step} className="card-dark relative text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold-shine font-display text-xl font-bold text-dark-950">
                {step.step}
              </div>
              <h3 className="font-sans text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-white/50">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
