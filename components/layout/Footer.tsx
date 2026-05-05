import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate text-cream/80">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <p className="font-serif text-2xl text-cream font-bold mb-1">
              Malermeisterin Junghans
            </p>
            <p className="text-gold text-sm tracking-widest uppercase font-sans mb-4">
              Leipzig
            </p>
            <p className="font-sans text-sm leading-relaxed text-cream/60">
              25 Jahre meisterliche Erfahrung in Maler-, Tapezier- und
              Gestaltungsarbeiten. Qualität, die bleibt.
            </p>
          </div>

          <div>
            <p className="font-serif text-lg text-cream mb-4">Kontakt</p>
            <ul className="space-y-3 font-sans text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                <span>Leipzig und Umgebung</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold shrink-0" />
                <a
                  href="tel:+493412345678"
                  className="hover:text-gold transition-colors"
                >
                  +49 341 / 123 456 78
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gold shrink-0" />
                <a
                  href="mailto:info@malermeisterin-junghans.de"
                  className="hover:text-gold transition-colors"
                >
                  info@malermeisterin-junghans.de
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-serif text-lg text-cream mb-4">Navigation</p>
            <ul className="space-y-2 font-sans text-sm">
              {[
                ["#leistungen", "Leistungen"],
                ["#ueber-uns", "Über uns"],
                ["#referenzen", "Referenzen"],
                ["#faq", "FAQ"],
                ["#kontakt", "Kontakt"],
                ["#", "Jobs"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="hover:text-gold transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4 font-sans text-xs text-cream/40">
          <p>
            © {new Date().getFullYear()} Malermeisterbetrieb Annett Junghans,
            Leipzig. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cream transition-colors">
              Impressum
            </a>
            <a href="#" className="hover:text-cream transition-colors">
              Datenschutz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
