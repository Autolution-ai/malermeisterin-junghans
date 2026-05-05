export interface Project {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  span?: "normal" | "tall" | "wide";
}

export const projects: Project[] = [
  {
    id: "1",
    title: "Wohnzimmer Renovation",
    category: "Innendesign",
    src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    alt: "Wohnzimmer mit frisch gestalteten Wänden",
    span: "tall",
  },
  {
    id: "2",
    title: "Strukturtapete Esszimmer",
    category: "Exklusive Tapeten",
    src: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=800&q=80",
    alt: "Esszimmer mit eleganter Strukturtapete",
    span: "normal",
  },
  {
    id: "3",
    title: "Farbberatung Schlafzimmer",
    category: "Farbberatung",
    src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
    alt: "Schlafzimmer mit individueller Farbgestaltung",
    span: "normal",
  },
  {
    id: "4",
    title: "Fassade Altbau Leipzig",
    category: "Fassaden",
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    alt: "Sanierte Fassade eines Altbaus",
    span: "wide",
  },
  {
    id: "5",
    title: "Design-Vinyl Büro",
    category: "Fußböden",
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    alt: "Modernes Büro mit Design-Vinylboden",
    span: "normal",
  },
  {
    id: "6",
    title: "Küche Wandgestaltung",
    category: "Malern & Tapezieren",
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    alt: "Küche mit individueller Wandgestaltung",
    span: "tall",
  },
];
