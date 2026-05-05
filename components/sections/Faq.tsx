"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqItems } from "@/lib/data/faq";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 md:py-32 bg-cream">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <AnimatedSection direction="left">
            <SectionHeading
              label="Häufige Fragen"
              title="Alles, was Sie wissen möchten"
              subtitle="Haben Sie eine weitere Frage? Sprechen Sie uns gerne direkt an."
            />
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="divide-y divide-sand">
              {faqItems.map((item, i) => (
                <div key={i} className="py-5">
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 text-left group"
                    aria-expanded={open === i}
                  >
                    <span className="font-sans font-medium text-slate group-hover:text-gold transition-colors">
                      {item.question}
                    </span>
                    <span className="shrink-0 text-gold">
                      {open === i ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>
                  <AnimatePresence>
                    {open === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="font-sans text-sm text-muted leading-relaxed pt-3">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
