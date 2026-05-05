import Image from "next/image";
import { Award, Users, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const badges = [
  { icon: <Award size={16} />, text: "25+ Jahre Erfahrung" },
  { icon: <Star size={16} />, text: "Silberner Meisterbrief" },
  { icon: <Users size={16} />, text: "Einzige Malermeisterin Leipzigs" },
];

export function About() {
  return (
    <section id="ueber-uns" className="py-24 md:py-32 bg-sand">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="left">
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
                  alt="Malermeisterin Annett Junghans"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gold rounded-xl p-5 shadow-xl">
                <p className="font-serif text-slate text-3xl font-bold leading-none">25</p>
                <p className="font-sans text-slate/80 text-xs uppercase tracking-wide mt-1">
                  Jahre Meisterbetrieb
                </p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <SectionHeading
              label="Über uns"
              title="Annett Junghans – Malermeisterin aus Leipzig"
              className="mb-6"
            />

            <p className="font-sans text-muted leading-relaxed mb-4">
              Als frühere Maßschneiderin bringe ich ein einzigartiges Gespür für
              Farben, Muster und Materialien mit – und als einzige Malermeisterin
              Leipzigs biete ich Ihnen eine Perspektive, die im Handwerk selten ist.
            </p>
            <p className="font-sans text-muted leading-relaxed mb-8">
              Ich entstamme einer Maler-Familie und führe den Betrieb meines Vaters
              weiter – mit moderner Ästhetik, hochwertigen Materialien wie Farrow &
              Ball und Little Greene und dem Anspruch, dass jeder Raum Ihre
              unverwechselbare Handschrift trägt.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {badges.map((badge, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/15 text-gold font-sans text-sm font-medium"
                >
                  {badge.icon}
                  {badge.text}
                </span>
              ))}
            </div>

            <blockquote className="border-l-2 border-gold pl-5 italic font-serif text-slate text-lg">
              "Wir behandeln Ihr Zuhause, als wäre es unseres."
            </blockquote>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
