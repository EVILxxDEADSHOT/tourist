import bhimashankarImg from "@/assets/bhimashankar.jpg";
import mountainImg from "@/assets/mountain-view.jpg";
import waterfallImg from "@/assets/ozar.png";
import shivneriImg from "@/assets/shivneri-fort.jpg";
import { MapPin, Clock, Star } from "lucide-react";

const attractions = [
  {
    name: "Bhimashankar Temple",
    distance: "54 km",
    duration: "~1.2 hour drive",
    type: "Religious & Heritage",
    rating: 5,
    img: bhimashankarImg,
    desc: "One of India's twelve sacred Jyotirlinga shrines dedicated to Lord Shiva, Bhimashankar Temple is set amidst the lush forests of the Sahyadri Hills. A revered pilgrimage site visited by thousands of devotees year-round, surrounded by breathtaking natural beauty.",
    highlights: ["Jyotirlinga Shrine", "Ancient Architecture", "Forest Trails", "Sunrise Views"],
  },
  {
    name: "Bhimashankar Wildlife Sanctuary",
    distance: "100 km",
    duration: "~3.2 hour drive",
    type: "Nature & Wildlife",
    rating: 5,
    img: mountainImg,
    desc: "A biodiversity hotspot and protected wildlife sanctuary in the Sahyadri mountain range. Home to the endangered Indian Giant Squirrel, various bird species, and rich flora. Perfect for nature lovers, birdwatchers, and trekkers.",
    highlights: ["Indian Giant Squirrel", "Birdwatching", "Nature Trails", "Monsoon Greenery"],
  },
  {
    name: "Ozar Ganpati Temple",
    distance: "30 km",
    duration: "~40 min drive",
    type: "Religious",
    rating: 5,
    img: waterfallImg,
    desc: "A revered temple dedicated to Lord Ganesha, located in the quaint town of Ozar. Known for its spiritual significance and vibrant festivals, especially during Ganesh Chaturthi. A must-visit for devotees and those interested in local culture.",
    highlights: ["Sacred Ganesha Idol", "Devotional Atmosphere", "Photography", "Local Cuisine"],
  },
  {
    name: "Shivneri Fort",
    distance: "35 km",
    duration: "~1 hour drive",
    type: "Historical",
    rating: 5,
    img: shivneriImg,
    desc: "The historic birthplace of Chhatrapati Shivaji Maharaj, the legendary Maratha warrior king. This majestic hilltop fort offers panoramic views of the surrounding valleys and is a must-visit for history enthusiasts and those interested in Maratha heritage.",
    highlights: ["Birthplace of Shivaji Maharaj", "Maratha History", "Panoramic Views", "Trekking"],
  },
];

export default function Attractions() {
  return (
    <main className="pt-20">
      {/* Page Hero */}
      <section className="py-20 text-center" style={{ background: "hsl(var(--charcoal))" }}>
        <p className="section-label text-gold mb-3">Explore</p>
        <h1 className="heading-luxury-light text-5xl md:text-6xl mb-4">Nearby Attractions</h1>
        <div className="ornament max-w-xs mx-auto">
          <span className="text-gold">✦</span>
        </div>
        <p className="text-cream/70 text-sm mt-4 max-w-md mx-auto leading-relaxed">
          SP Tourist Home is your perfect gateway to the wonders of Bhimashankar and the Western Ghats region.
        </p>
      </section>

      {/* Attractions Grid */}
      <section className="section-luxury bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-16">
            {attractions.map((att, idx) => (
              <div
                key={att.name}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  idx % 2 === 1 ? "lg:grid-flow-row-dense" : ""
                }`}
              >
                {/* Image */}
                <div className={`${idx % 2 === 1 ? "lg:col-start-2" : ""}`}>
                  <div className="relative rounded-xl overflow-hidden shadow-xl h-80">
                    <img
                      src={att.img}
                      alt={att.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="text-xs bg-gold text-white px-3 py-1 rounded-full font-semibold">
                        {att.type}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={idx % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: att.rating }).map((_, i) => (
                      <Star key={i} size={12} fill="hsl(var(--gold))" className="text-gold" />
                    ))}
                  </div>
                  <h2 className="heading-luxury text-3xl mb-3">{att.name}</h2>

                  <div className="flex flex-wrap gap-4 mb-5">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin size={14} className="text-gold" />
                      <span>{att.distance} from hotel</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock size={14} className="text-gold" />
                      <span>{att.duration}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{att.desc}</p>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal mb-3">
                      Highlights
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {att.highlights.map((h) => (
                        <span
                          key={h}
                          className="text-xs bg-cream text-muted-foreground px-3 py-1 rounded-full border border-border"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center" style={{ background: "hsl(var(--cream))" }}>
        <div className="max-w-lg mx-auto px-4">
          <p className="section-label mb-3">Plan Your Trip</p>
          <h2 className="heading-luxury mb-4">Book Your Stay & Explore</h2>
          <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
            Let SP Tourist Home be your base for an unforgettable adventure in the Bhimashankar region.
          </p>
          <a href="/#booking" className="btn-gold">
            Book a Room Now
          </a>
        </div>
      </section>
    </main>
  );
}
