import heroImg from "@/assets/hero-hotel.jpg";
import standardRoomImg from "@/assets/standard-room.jpg";
import deluxeRoomImg from "@/assets/deluxe-room.jpg";
import bhimashankarImg from "@/assets/bhimashankar.jpg";
import mountainImg from "@/assets/mountain-view.jpg";
import { Link } from "react-router-dom";
import {
  Wifi,
  AirVent,
  Car,
  ConciergeBell,
  Tv,
  MapPin,
  Star,
  Phone,
  MessageCircle,
  ChevronRight,
} from "lucide-react";
import BookingSection from "@/components/BookingSection";

const amenities = [
  { icon: Wifi, label: "Free WiFi", desc: "High-speed internet throughout the property" },
  { icon: AirVent, label: "Air Conditioning", desc: "Climate-controlled rooms for your comfort" },
  { icon: Car, label: "Free Parking", desc: "Ample secure parking for all guests" },
  { icon: ConciergeBell, label: "Room Service", desc: "In-room dining and concierge support" },
  { icon: Tv, label: "Television", desc: "LED TV with cable channels in every room" },
];

const reviews = [
  {
    name: "Rahul & Family",
    location: "Pune",
    rating: 5,
    text: "Absolutely beautiful stay! The rooms were clean and the staff was incredibly warm and welcoming. Perfect base for the Bhimashankar trek.",
    date: "December 2024",
  },
  {
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    text: "We loved every moment of our stay. The view from the room is breathtaking and the hospitality is top-notch. Will definitely return!",
    date: "November 2024",
  },
  {
    name: "Amit Kulkarni",
    location: "Nashik",
    rating: 4,
    text: "Great value for money. Comfortable beds, good food, and a very convenient location for visiting the temple. Highly recommended!",
    date: "January 2025",
  },
];

const attractions = [
  {
    name: "Bhimashankar Temple",
    dist: "12 km",
    img: bhimashankarImg,
    desc: "One of the 12 Jyotirlingas, a sacred Shiva temple in lush forest.",
  },
  {
    name: "Bhimashankar Wildlife Sanctuary",
    dist: "10 km",
    img: mountainImg,
    desc: "A biodiversity hotspot home to rare Giant Squirrel and rich flora.",
  },
];

export default function Index() {
  return (
    <main>
      {/* ── Hero ─────────────────────────────────────── */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <img
          src={heroImg}
          alt="SP Tourist Home Lodge"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.65) 100%)" }}
        />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p
            className="section-label text-gold mb-4 animate-fade-up"
            style={{ animationDelay: "0s", color: "hsl(var(--gold-light))" }}
          >
            Welcome to
          </p>
          <h1
            className="font-serif text-5xl sm:text-6xl md:text-7xl text-white font-normal leading-tight mb-4 animate-fade-up"
            style={{ animationDelay: "0.15s" }}
          >
            SP Tourist Home
          </h1>
          <p
            className="text-white/80 text-lg md:text-xl mb-2 animate-fade-up font-light"
            style={{ animationDelay: "0.25s" }}
          >
            A Premium Family Lodge in the Heart of the Western Ghats
          </p>
          <div
            className="ornament max-w-xs mx-auto my-5 animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <span style={{ color: "hsl(var(--gold))" }}>✦</span>
          </div>
          <p
            className="text-white/65 text-sm tracking-widest uppercase mb-10 animate-fade-up"
            style={{ animationDelay: "0.35s" }}
          >
            <MapPin size={12} className="inline mr-1" />
            Bhimashankar Road, Ambegaon, Pune, Maharashtra
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up"
            style={{ animationDelay: "0.45s" }}
          >
            <a href="#booking" className="btn-gold text-sm">
              Book Your Stay
            </a>
            <a href="tel:+919011014242" className="btn-outline-gold text-sm" style={{ color: "white", borderColor: "rgba(255,255,255,0.6)" }}>
              <Phone size={15} /> Call Now
            </a>
            <a
              href="https://wa.me/919011014242"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold text-sm"
              style={{ color: "white", borderColor: "rgba(255,255,255,0.6)" }}
            >
              <MessageCircle size={15} /> WhatsApp
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
          <div className="w-px h-8 bg-white/40" />
        </div>
      </section>

      {/* ── Welcome Strip ─────────────────────────────── */}
      <section className="py-10 bg-charcoal text-center">
        <p className="text-cream/80 text-sm tracking-[0.25em] uppercase font-light">
          ✦ &nbsp; Comfort · Nature · Hospitality &nbsp; ✦
        </p>
      </section>

      {/* ── Amenities ─────────────────────────────────── */}
      <section className="section-luxury bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Our Facilities</p>
            <h2 className="heading-luxury mb-4">Premium Amenities</h2>
            <div className="ornament max-w-xs mx-auto">
              <span className="text-gold">✦</span>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {amenities.map((a) => (
              <div key={a.label} className="amenity-card">
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-4">
                  <a.icon size={24} className="text-gold" />
                </div>
                <p className="font-semibold text-charcoal text-sm mb-1">{a.label}</p>
                <p className="text-muted-foreground text-xs leading-relaxed hidden sm:block">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Rooms ─────────────────────────────── */}
      <section className="section-luxury bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Accommodations</p>
            <h2 className="heading-luxury mb-4">Our Rooms</h2>
            <div className="ornament max-w-xs mx-auto">
              <span className="text-gold">✦</span>
            </div>
            <p className="text-muted-foreground mt-4 max-w-md mx-auto text-sm">
              Each room is thoughtfully designed to provide comfort, elegance, and a connection to the natural beauty of the Ghats.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Standard Room */}
            <div className="card-luxury">
              <div className="relative h-64 overflow-hidden">
                <img src={standardRoomImg} alt="Standard Room" className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4">
                  <span className="room-badge">Standard</span>
                </div>
              </div>
              <div className="p-7">
                <h3 className="font-serif text-2xl text-charcoal mb-2">Standard Room</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  Comfortable and elegantly appointed rooms with all essential amenities. Ideal for families and couples seeking a peaceful retreat.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["Free WiFi", "AC", "TV", "Room Service", "Parking"].map((f) => (
                    <span key={f} className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">
                      {f}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Starting from</p>
                    <p className="text-2xl font-semibold text-gold">₹ Contact Us</p>
                  </div>
                  <Link to="/rooms" className="btn-gold text-xs py-2 px-5">
                    View Details
                  </Link>
                </div>
              </div>
            </div>

            {/* Deluxe Room */}
            <div className="card-luxury">
              <div className="relative h-64 overflow-hidden">
                <img src={deluxeRoomImg} alt="Deluxe Room" className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4">
                  <span className="room-badge" style={{ background: "hsl(var(--charcoal))" }}>
                    Deluxe
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-gold text-white text-xs px-2 py-1 rounded font-semibold">
                  ⭐ Best Value
                </div>
              </div>
              <div className="p-7">
                <h3 className="font-serif text-2xl text-charcoal mb-2">Deluxe Room</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  Spacious and luxuriously furnished deluxe suite with premium bedding, panoramic views, and enhanced in-room facilities.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["Free WiFi", "AC", "TV", "Room Service", "Parking", "Premium View"].map((f) => (
                    <span key={f} className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">
                      {f}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Starting from</p>
                    <p className="text-2xl font-semibold text-gold">₹ Contact Us</p>
                  </div>
                  <Link to="/rooms" className="btn-gold text-xs py-2 px-5">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link to="/rooms" className="btn-outline-gold">
              View All Rooms <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Booking Section ─────────────────────────── */}
      <BookingSection />

      {/* ── Reviews ────────────────────────────────── */}
      <section className="section-luxury bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Testimonials</p>
            <h2 className="heading-luxury mb-4">Guest Reviews</h2>
            <div className="ornament max-w-xs mx-auto">
              <span className="text-gold">✦</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div key={review.name} className="review-card">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="hsl(var(--gold))" className="text-gold" />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5 italic">
                  "{review.text}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-charcoal text-sm">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{review.location}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">{review.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Nearby Attractions Preview ──────────────── */}
      <section className="section-luxury bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Explore Nearby</p>
            <h2 className="heading-luxury mb-4">Attractions Around Us</h2>
            <div className="ornament max-w-xs mx-auto">
              <span className="text-gold">✦</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {attractions.map((att) => (
              <div key={att.name} className="card-luxury">
                <div className="h-56 overflow-hidden">
                  <img src={att.img} alt={att.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-xl text-charcoal mb-1">{att.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{att.desc}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-xs bg-gold/10 text-gold px-3 py-1 rounded-full font-semibold whitespace-nowrap">
                      {att.dist}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/attractions" className="btn-outline-gold">
              Explore All Attractions <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ─────────────────────────────── */}
      <section
        className="relative py-24 text-center overflow-hidden"
        style={{ background: "hsl(var(--charcoal))" }}
      >
        <div className="relative z-10 max-w-2xl mx-auto px-4">
          <p className="section-label text-gold mb-4">Plan Your Visit</p>
          <h2 className="heading-luxury-light mb-6">
            Experience the Warmth of SP Tourist Home
          </h2>
          <p className="text-cream/70 text-sm mb-8 leading-relaxed">
            Gateway to Bhimashankar — where serene nature meets heartfelt hospitality. Book your stay today and create memories that last a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#booking" className="btn-gold">
              Reserve Your Room
            </a>
            <Link to="/gallery" className="btn-outline-gold" style={{ color: "hsl(var(--cream))", borderColor: "rgba(255,255,255,0.3)" }}>
              View Gallery
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
