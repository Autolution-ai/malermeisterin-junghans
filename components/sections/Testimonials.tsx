"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials } from "@/lib/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  };
  const next = () => {
    setDirection(1);
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));
  };

  return (
    <section className="py-24 md:py-32 bg-sand overflow-hidden">
      <div className="container mx-auto px-6">
        <AnimatedSection className="mb-16 text-center">
          <SectionHeading
            label="Kundenstimmen"
            title="Was unsere Kunden sagen"
            centered
          />
        </AnimatedSection>

        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="bg-white rounded-2xl p-8 md:p-10 shadow-sm text-center"
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map(
                  (_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="fill-gold text-gold"
                    />
                  )
                )}
              </div>
              <blockquote className="font-serif text-slate text-xl md:text-2xl leading-relaxed italic mb-8">
                &ldquo;{testimonials[current].text}&rdquo;
              </blockquote>
              <p className="font-sans font-medium text-slate">
                {testimonials[current].name}
              </p>
              <p className="font-sans text-sm text-muted mt-1">
                {testimonials[current].location}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-3 rounded-full border border-sand-dark hover:bg-white hover:border-gold transition-colors text-muted hover:text-gold"
              aria-label="Vorherige Bewertung"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === current ? "bg-gold w-6" : "bg-muted/30"
                  }`}
                  aria-label={`Bewertung ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="p-3 rounded-full border border-sand-dark hover:bg-white hover:border-gold transition-colors text-muted hover:text-gold"
              aria-label="Nächste Bewertung"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
