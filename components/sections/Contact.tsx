"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="kontakt" className="py-24 md:py-32 bg-sand">
      <div className="container mx-auto px-6">
        <AnimatedSection className="mb-16">
          <SectionHeading
            label="Kontakt"
            title="Sprechen wir über Ihr Projekt"
            subtitle="Kein Standardangebot – nur Ihre individuelle Beratung."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <AnimatedSection direction="left">
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="text-gold text-5xl mb-4">✓</div>
                  <h3 className="font-serif text-2xl text-slate mb-2">
                    Vielen Dank!
                  </h3>
                  <p className="font-sans text-muted">
                    Wir melden uns schnellstmöglich bei Ihnen.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-sans text-sm font-medium text-slate mb-1.5">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ihr Name"
                        className="w-full font-sans text-sm px-4 py-3 rounded-lg border border-sand bg-cream focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-sm font-medium text-slate mb-1.5">
                        Telefon
                      </label>
                      <input
                        type="tel"
                        placeholder="+49 ..."
                        className="w-full font-sans text-sm px-4 py-3 rounded-lg border border-sand bg-cream focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-sans text-sm font-medium text-slate mb-1.5">
                      E-Mail *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="ihre@email.de"
                      className="w-full font-sans text-sm px-4 py-3 rounded-lg border border-sand bg-cream focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-sm font-medium text-slate mb-1.5">
                      Ihr Projekt / Nachricht *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Beschreiben Sie kurz, was Sie planen..."
                      className="w-full font-sans text-sm px-4 py-3 rounded-lg border border-sand bg-cream focus:outline-none focus:border-gold transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gold text-slate font-sans font-medium py-4 rounded-md hover:bg-gold/90 transition-all hover:scale-[1.01] active:scale-[0.99]"
                  >
                    Anfrage absenden
                  </button>
                  <p className="font-sans text-xs text-muted text-center">
                    Wir antworten innerhalb von 24 Stunden.
                  </p>
                </form>
              )}
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" className="flex flex-col justify-center gap-8">
            {[
              {
                icon: <Phone size={20} />,
                label: "Telefon",
                value: "+49 341 / 123 456 78",
                href: "tel:+493412345678",
              },
              {
                icon: <Mail size={20} />,
                label: "E-Mail",
                value: "info@malermeisterin-junghans.de",
                href: "mailto:info@malermeisterin-junghans.de",
              },
              {
                icon: <MapPin size={20} />,
                label: "Einsatzgebiet",
                value: "Leipzig und Umgebung",
                href: null,
              },
              {
                icon: <Clock size={20} />,
                label: "Öffnungszeiten",
                value: "Mo–Fr 7:30–17:00 Uhr",
                href: null,
              },
            ].map((item) => (
              <div key={item.label} className="flex gap-5 items-start">
                <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center text-gold shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="font-sans text-xs uppercase tracking-widest text-muted mb-1">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="font-sans font-medium text-slate hover:text-gold transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="font-sans font-medium text-slate">
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
