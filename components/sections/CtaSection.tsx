import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function CtaSection() {
  return (
    <section className="py-24 md:py-32 bg-slate relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, oklch(88% 0.07 78) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection className="max-w-3xl mx-auto text-center">
          <p className="font-sans text-gold text-sm tracking-widest uppercase mb-4">
            Ihr nächstes Projekt
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream leading-tight mb-6">
            Ihr nächstes Projekt verdient{" "}
            <span className="italic text-gold">das Beste.</span>
          </h2>
          <p className="font-sans text-cream/70 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
            Kein Standardangebot, keine Massenabfertigung – nur Ihr individuelles
            Projekt. Lassen Sie uns gemeinsam Ihren Raum neu denken.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#kontakt"
              className="bg-gold text-slate font-sans font-medium px-8 py-4 rounded-md hover:bg-gold/90 transition-all hover:scale-[1.02] active:scale-[0.98] text-center"
            >
              Kostenlose Beratung anfragen
            </a>
            <a
              href="tel:+493412345678"
              className="border border-cream/30 text-cream font-sans font-medium px-8 py-4 rounded-md hover:bg-cream/10 transition-all text-center"
            >
              Direkt anrufen
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
