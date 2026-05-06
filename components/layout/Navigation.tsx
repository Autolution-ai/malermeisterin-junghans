"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Leistungen", href: "#leistungen" },
  { label: "Über uns", href: "#ueber-uns" },
  { label: "Referenzen", href: "#referenzen" },
  { label: "FAQ", href: "#faq" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-cream/95 backdrop-blur-md shadow-sm"
            : "bg-gradient-to-b from-black/40 to-transparent"
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between h-18 py-4">
          <a
            href="#"
            className={cn(
              "font-serif text-xl font-bold leading-tight transition-colors",
              scrolled ? "text-slate" : "text-cream"
            )}
            onClick={() => setIsOpen(false)}
          >
            Malermeisterin
            <span className="block text-gold text-sm font-normal tracking-widest uppercase font-sans">
              Junghans Leipzig
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "font-sans text-sm tracking-wide transition-colors hover:text-gold",
                  scrolled ? "text-muted" : "text-cream"
                )}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontakt"
              className="bg-gold text-slate font-sans font-medium text-sm px-5 py-2.5 rounded-md hover:bg-gold/90 transition-colors"
            >
              Anfrage stellen
            </a>
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "md:hidden p-2 rounded-md transition-colors",
              scrolled ? "text-slate" : "text-cream"
            )}
            aria-label={isOpen ? "Menü schließen" : "Menü öffnen"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-slate flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07 }}
                onClick={() => setIsOpen(false)}
                className="font-serif text-3xl text-cream hover:text-gold transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#kontakt"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              onClick={() => setIsOpen(false)}
              className="mt-4 bg-gold text-slate font-sans font-medium text-lg px-8 py-4 rounded-md hover:bg-gold/90 transition-colors"
            >
              Anfrage stellen
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
