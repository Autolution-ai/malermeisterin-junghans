import {
  Layers,
  PaintBucket,
  Sparkles,
  Building2,
  Square,
  Palette,
} from "lucide-react";
import { services } from "@/lib/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const iconMap: Record<string, React.ReactNode> = {
  Layers: <Layers size={28} />,
  PaintBucket: <PaintBucket size={28} />,
  Sparkles: <Sparkles size={28} />,
  Building2: <Building2 size={28} />,
  Square: <Square size={28} />,
  Palette: <Palette size={28} />,
};

export function Services() {
  return (
    <section id="leistungen" className="py-24 md:py-32 bg-cream">
      <div className="container mx-auto px-6">
        <AnimatedSection className="mb-16">
          <SectionHeading
            label="Was wir für Sie tun"
            title="Unsere Leistungen"
            subtitle="Von der individuellen Farbberatung bis zur Fassadengestaltung – wir begleiten Ihr Projekt von der ersten Idee bis zum perfekten Ergebnis."
          />
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <div className="group p-8 bg-white rounded-xl border border-sand hover:border-gold/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="text-gold mb-5 transition-transform duration-300 group-hover:scale-110">
                  {iconMap[service.icon]}
                </div>
                <h3 className="font-serif text-xl text-slate mb-3">
                  {service.title}
                </h3>
                <p className="font-sans text-sm text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
