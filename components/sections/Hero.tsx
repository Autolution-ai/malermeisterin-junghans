"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=85"
        alt="Hochwertiger Innenraum"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate/80 via-slate/50 to-slate/20" />

      <div className="relative z-10 container mx-auto px-6 flex flex-col items-start max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gold text-sm font-sans tracking-widest uppercase mb-4"
        >
          Malermeisterin · Leipzig · 25 Jahre Erfahrung
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl text-cream leading-tight mb-6"
        >
          Räume, die Ihre
          <br />
          <span className="italic text-gold-light">Persönlichkeit</span>
          <br />
          widerspiegeln.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="font-sans text-cream/80 text-lg md:text-xl max-w-xl mb-10 leading-relaxed"
        >
          Annett Junghans – Malermeisterin aus Leipzig. Individuelle
          Farbkonzepte, Premium-Tapeten und handwerkliche Perfektion seit über
          25 Jahren.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#kontakt"
            className="bg-gold text-slate font-sans font-medium px-8 py-4 rounded-md hover:bg-gold/90 transition-all hover:scale-[1.02] active:scale-[0.98] text-center"
          >
            Beratung anfragen
          </a>
          <a
            href="#referenzen"
            className="border border-cream/50 text-cream font-sans font-medium px-8 py-4 rounded-md hover:bg-cream/10 transition-all text-center"
          >
            Referenzen ansehen
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#leistungen"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-cream/60 hover:text-gold transition-colors"
        aria-label="Nach unten scrollen"
      >
        <ChevronDown size={32} />
      </motion.a>
    </section>
  );
}
