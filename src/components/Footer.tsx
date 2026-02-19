import { Link } from "react-router-dom";
import { Phone, MapPin, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="section-dark pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-2xl text-cream mb-2">SP Tourist Home</h3>
            <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">Lodge · Ambegaon · Pune</p>
            <p className="text-cream/70 text-sm leading-relaxed mb-6 max-w-xs">
              A premium family lodge nestled in the heart of the Western Ghats, offering warm hospitality and unforgettable experiences near Bhimashankar.
            </p>
            <div className="flex gap-3">
              <a
                href="tel:+919011014242"
                className="btn-outline-gold text-xs py-2 px-4"
                style={{ borderColor: "hsl(var(--gold))", color: "hsl(var(--gold))" }}
              >
                <Phone size={13} className="inline mr-1" /> Call Us
              </a>
              <a
                href="https://wa.me/919011014242"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-xs py-2 px-4"
              >
                <MessageCircle size={13} className="inline mr-1" /> WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-cream font-semibold text-sm tracking-wider uppercase mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Our Rooms", href: "/rooms" },
                { label: "Photo Gallery", href: "/gallery" },
                { label: "Nearby Attractions", href: "/attractions" },
                { label: "Contact & Directions", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-cream/65 hover:text-gold text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-cream font-semibold text-sm tracking-wider uppercase mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin size={15} className="text-gold mt-0.5 flex-shrink-0" />
                <span className="text-cream/65 text-sm leading-relaxed">
                  Manchar–Bhimashankar Road, Landewadi, Taluka Ambegaon, Chinchodi, Pune 410503
                </span>
              </li>
              <li className="flex gap-3">
                <Phone size={15} className="text-gold mt-0.5 flex-shrink-0" />
                <a href="tel:+919011014242" className="text-cream/65 hover:text-gold text-sm transition-colors">
                  +91 90110 14242
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={15} className="text-gold mt-0.5 flex-shrink-0" />
                <a href="mailto:mrshewale24@gmail.com" className="text-cream/65 hover:text-gold text-sm transition-colors">
                  mrshewale24@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-cream/40 text-xs">
            © {new Date().getFullYear()} SP Tourist Home Lodge. All rights reserved.
          </p>
          <p className="text-cream/40 text-xs">
            Ambegaon, Pune, Maharashtra, India
          </p>
        </div>
      </div>
    </footer>
  );
}
