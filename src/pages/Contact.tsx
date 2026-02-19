import { Phone, MessageCircle, MapPin, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <main className="pt-20">
      {/* Page Hero */}
      <section className="py-20 text-center" style={{ background: "hsl(var(--charcoal))" }}>
        <p className="section-label text-gold mb-3">Get in Touch</p>
        <h1 className="heading-luxury-light text-5xl md:text-6xl mb-4">Contact Us</h1>
        <div className="ornament max-w-xs mx-auto">
          <span className="text-gold">✦</span>
        </div>
        <p className="text-cream/70 text-sm mt-4 max-w-md mx-auto leading-relaxed">
          We're here to help plan your perfect stay. Reach out anytime.
        </p>
      </section>

      <section className="section-luxury bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Info */}
            <div>
              <p className="section-label mb-3">Find Us</p>
              <h2 className="heading-luxury mb-6">SP Tourist Home Lodge</h2>

              <div className="space-y-6 mb-10">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal text-sm mb-1">Address</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      SP Tourist Home (Lodge)<br />
                      2V7V+J2V, Manchar–Bhimashankar Road<br />
                      Landewadi, Taluka Ambegaon District<br />
                      Chinchodi, Pune, Maharashtra 410503
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal text-sm mb-1">Phone</p>
                    <a href="tel:+919011014242" className="text-gold hover:underline text-sm font-medium">
                      +91 90110 14242
                    </a>
                    <p className="text-xs text-muted-foreground mt-0.5">Available 24/7 for reservations</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={20} className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal text-sm mb-1">WhatsApp</p>
                    <a
                      href="https://wa.me/919011014242"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 hover:underline text-sm font-medium"
                    >
                      Chat on WhatsApp →
                    </a>
                    <p className="text-xs text-muted-foreground mt-0.5">Fastest way to reach us</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal text-sm mb-1">Email</p>
                    <a href="mailto:mrshewale24@gmail.com" className="text-gold hover:underline text-sm font-medium">
                      mrshewale24@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Clock size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal text-sm mb-2">Reception Hours</p>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>Check-in: <span className="text-charcoal font-medium">12:00 PM onwards</span></p>
                      <p>Check-out: <span className="text-charcoal font-medium">11:00 AM</span></p>
                      <p>Reception: <span className="text-charcoal font-medium">Open 24/7</span></p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <a href="tel:+919011014242" className="btn-gold">
                  <Phone size={15} /> Call Now
                </a>
                <a
                  href="https://wa.me/919011014242?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20rooms%20at%20SP%20Tourist%20Home."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold"
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
              </div>

              {/* Directions */}
              <div className="mt-8 bg-cream rounded-xl p-6">
                <p className="font-semibold text-charcoal text-sm mb-3">How to Reach Us</p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="text-gold font-medium">From Pune:</span> ~80 km via Manchar Road (approx. 2.5 hrs)</li>
                  <li><span className="text-gold font-medium">From Mumbai:</span> ~130 km via Pune-Nashik Highway (approx. 4 hrs)</li>
                  <li><span className="text-gold font-medium">Nearest Town:</span> Manchar — 15 km</li>
                  <li><span className="text-gold font-medium">Nearest Railway:</span> Pune Junction — 70 km</li>
                </ul>
              </div>
            </div>

            {/* Map */}
            <div className="space-y-5">
              <div className="rounded-xl overflow-hidden shadow-xl" style={{ height: "420px" }}>
                <iframe
                  title="SP Tourist Home Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3775.2305127785694!2d73.79!3d19.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be8d5a67c1a2f13%3A0x0!2sSP%20Tourist%20Home%20(Lodge)!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href="https://maps.google.com/?q=SP+Tourist+Home+Lodge+Landewadi+Ambegaon+Pune"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold w-full justify-center text-sm"
              >
                <MapPin size={15} /> Open in Google Maps
              </a>

              {/* Quick Info */}
              <div className="bg-charcoal rounded-xl p-6 text-cream">
                <p className="text-gold text-xs font-semibold tracking-wider uppercase mb-4">
                  Location Highlights
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Bhimashankar Temple", value: "12 km" },
                    { label: "Wildlife Sanctuary", value: "10 km" },
                    { label: "Shivneri Fort", value: "35 km" },
                    { label: "Pune City", value: "~80 km" },
                  ].map((item) => (
                    <div key={item.label}>
                      <p className="text-cream/50 text-xs">{item.label}</p>
                      <p className="text-gold text-sm font-semibold">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
