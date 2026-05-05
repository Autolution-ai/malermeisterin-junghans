export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Susanne M.",
    location: "Leipzig-Gohlis",
    text: "Frau Junghans hat unser Wohnzimmer mit einem wunderschönen Farbkonzept komplett verwandelt. Die Beratung war ausführlich und sehr persönlich – sie hat wirklich verstanden, was wir uns vorstellen. Ergebnis: traumhaft.",
    rating: 5,
  },
  {
    id: "2",
    name: "Thomas K.",
    location: "Leipzig-Connewitz",
    text: "Pünktlich, sauber, professionell. Das Team hat unsere Altbauwohnung tapeziert und gestrichen – inklusive Decke. Hervorragende Qualität, faire Preise und absolut verlässlich. Klare Empfehlung!",
    rating: 5,
  },
  {
    id: "3",
    name: "Familie Becker",
    location: "Leipzig-Plagwitz",
    text: "Wir haben uns für eine Farrow-&-Ball-Tapete entschieden und Frau Junghans hat uns durch die riesige Auswahl perfekt beraten. Die Verlegung war makellos. Unser Esszimmer ist jetzt ein echter Hingucker.",
    rating: 5,
  },
];
