"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type FAQItem = { question: string; answer: string };

export default function FAQ({
  items,
  title = "Frequently Asked Questions",
  subtitle = "Find answers to common questions about our services, booking process, and more.",
}: {
  items: FAQItem[];
  title?: string;
  subtitle?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-pad">
      <div className="container-main max-w-3xl">
        <p className="mb-2 text-center text-sm font-semibold uppercase tracking-widest text-gold">
          Got Questions?
        </p>
        <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-white/50">{subtitle}</p>

        <div className="mt-10 space-y-3">
          {items.map((item, i) => {
            const open = openIndex === i;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-xl border border-white/5 bg-dark-800"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                >
                  <span className="font-semibold text-white">{item.question}</span>
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold transition",
                      open && "rotate-45"
                    )}
                  >
                    +
                  </span>
                </button>
                <div className={cn("faq-answer", open && "open")}>
                  <div>
                    <p className="px-5 pb-4 text-sm leading-relaxed text-white/55">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
