export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
}

export const services: Service[] = [
  {
    id: "innendesign",
    title: "Innendesign",
    description:
      "Individuelle Raumkonzepte, die Ihren Wohnstil widerspiegeln. Von der ersten Idee bis zur fertigen Gestaltung.",
    icon: "Layers",
    href: "#leistungen",
  },
  {
    id: "malern-tapezieren",
    title: "Malern & Tapezieren",
    description:
      "Professionelle Maler- und Tapezierarbeiten mit höchster Sorgfalt und modernsten Techniken.",
    icon: "PaintBucket",
    href: "#leistungen",
  },
  {
    id: "exklusive-tapeten",
    title: "Exklusive Tapeten",
    description:
      "Premium-Tapeten von Farrow & Ball und Little Greene – ausgewählt und verlegt mit Expertise.",
    icon: "Sparkles",
    href: "#leistungen",
  },
  {
    id: "fassaden",
    title: "Fassadenarbeiten",
    description:
      "Fachgerechte Fassadengestaltung und -sanierung für ein dauerhaft ansprechendes Erscheinungsbild.",
    icon: "Building2",
    href: "#leistungen",
  },
  {
    id: "fussboeden",
    title: "Fußböden",
    description:
      "Verlegung von Design-Vinylbelägen und Laminat – langlebig, modern und pflegeleicht.",
    icon: "Square",
    href: "#leistungen",
  },
  {
    id: "farbberatung",
    title: "Farbberatung",
    description:
      "Maßgeschneiderte Farbkonzepte passend zu Ihrem Raum, Licht und persönlichem Stil.",
    icon: "Palette",
    href: "#leistungen",
  },
];
