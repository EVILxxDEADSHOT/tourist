import standardRoomImg from "@/assets/standard-room.jpg";
import deluxeRoomImg from "@/assets/deluxe-room.jpg";
import lobbyImg from "@/assets/hotel-lobby.jpg";
import { Check, Phone, MessageCircle } from "lucide-react";

const rooms = [
  {
    name: "Standard Room",
    tag: "Standard",
    tagBg: "hsl(var(--gold))",
    img: standardRoomImg,
    gallery: [standardRoomImg, lobbyImg],
    price: "Contact for pricing",
    desc: "Our thoughtfully designed Standard Rooms offer a perfect blend of comfort and style. Ideal for families, couples, or solo travellers seeking a peaceful retreat amidst the scenic Western Ghats. Each room features quality furnishings and all essential modern amenities to make your stay truly pleasant.",
    amenities: [
      "Double / Twin Beds with Premium Bedding",
      "Free High-Speed WiFi",
      "Air Conditioning",
      "LED Television with Cable Channels",
      "Attached Private Bathroom",
      "Hot & Cold Running Water",
      "Room Service Available",
      "Daily Housekeeping",
      "Free Parking",
    ],
    details: [
      { label: "Room Size", value: "~250 sq ft" },
      { label: "Occupancy", value: "2–3 Guests" },
      { label: "Bed Type", value: "Double / Twin" },
    ],
  },
  {
    name: "Deluxe Room",
    tag: "Deluxe",
    tagBg: "hsl(var(--charcoal))",
    img: deluxeRoomImg,
    gallery: [deluxeRoomImg, standardRoomImg],
    price: "Contact for pricing",
    desc: "Experience elevated luxury in our spacious Deluxe Rooms, designed for guests who desire that extra touch of indulgence. Featuring premium furnishings, enhanced in-room facilities, and stunning views of the surrounding landscape, our Deluxe Rooms offer an unforgettable hospitality experience.",
    amenities: [
      "King Size Bed with Luxury Bedding",
      "Free High-Speed WiFi",
      "Air Conditioning with Climate Control",
      "32\" LED Smart Television",
      "Attached Premium Bathroom",
      "24/7 Hot & Cold Running Water",
      "Priority Room Service",
      "Daily Housekeeping & Turndown Service",
      "Free Parking",
      "Complimentary Welcome Drink",
      "Mountain / Garden Panoramic View",
    ],
    details: [
      { label: "Room Size", value: "~380 sq ft" },
      { label: "Occupancy", value: "2–3 Guests" },
      { label: "Bed Type", value: "King Size" },
      { label: "View", value: "Mountain / Garden" },
    ],
  },
];

export default function Rooms() {
  return (
    <main className="pt-20">
      {/* Page Hero */}
      <section
        className="py-20 text-center"
        style={{ background: "hsl(var(--charcoal))" }}
      >
        <p className="section-label text-gold mb-3">Accommodations</p>
        <h1 className="heading-luxury-light text-5xl md:text-6xl mb-4">Our Rooms</h1>
        <div className="ornament max-w-xs mx-auto">
          <span className="text-gold">✦</span>
        </div>
        <p className="text-cream/70 text-sm mt-4 max-w-md mx-auto leading-relaxed">
          Carefully curated accommodations that blend comfort, elegance, and the natural charm of the Western Ghats.
        </p>
      </section>

      {/* Rooms */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        {rooms.map((room, idx) => (
          <div
            key={room.name}
            className={`grid lg:grid-cols-2 gap-12 items-start ${idx % 2 === 1 ? "lg:grid-flow-row-dense" : ""}`}
          >
            {/* Image */}
            <div className={idx % 2 === 1 ? "lg:col-start-2" : ""}>
              <div className="relative rounded-xl overflow-hidden shadow-xl">
                <img
                  src={room.img}
                  alt={room.name}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span
                    className="room-badge"
                    style={{ background: room.tagBg }}
                  >
                    {room.tag}
                  </span>
                </div>
              </div>
              {/* Detail pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
                {room.details.map((d) => (
                  <div key={d.label} className="bg-cream rounded-lg p-3 text-center">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{d.label}</p>
                    <p className="text-sm font-semibold text-charcoal">{d.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className={idx % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
              <p className="section-label mb-3">{room.tag} Accommodation</p>
              <h2 className="heading-luxury mb-4">{room.name}</h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                {room.desc}
              </p>

              {/* Amenities */}
              <div className="mb-8">
                <p className="font-semibold text-charcoal text-sm uppercase tracking-wider mb-4">
                  Room Amenities
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {room.amenities.map((a) => (
                    <div key={a} className="flex items-start gap-2">
                      <Check size={14} className="text-gold mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{a}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing */}
              <div className="bg-cream rounded-xl p-6 mb-6">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Pricing</p>
                <p className="text-xl font-semibold text-gold mb-1">{room.price}</p>
                <p className="text-xs text-muted-foreground">Contact us for seasonal rates and group discounts.</p>
              </div>

              {/* CTA */}
              <div className="flex flex-wrap gap-3">
                <a href="#booking" className="btn-gold">
                  Book This Room
                </a>
                <a
                  href="https://wa.me/919011014242"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold flex items-center gap-2"
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
                <a href="tel:+919011014242" className="btn-outline-gold flex items-center gap-2">
                  <Phone size={15} /> Call
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Booking CTA */}
      <section id="booking" className="py-20 text-center" style={{ background: "hsl(var(--cream))" }}>
        <div className="max-w-lg mx-auto px-4">
          <p className="section-label mb-3">Ready to Book?</p>
          <h2 className="heading-luxury mb-4">Reserve Your Room Today</h2>
          <div className="ornament max-w-xs mx-auto">
            <span className="text-gold">✦</span>
          </div>
          <p className="text-muted-foreground text-sm mt-4 mb-8 leading-relaxed">
            Contact us directly for the best rates and personalised service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+919011014242" className="btn-gold">
              <Phone size={15} /> Call to Book
            </a>
            <a
              href="https://wa.me/919011014242?text=Hi%2C%20I%20want%20to%20book%20a%20room%20at%20SP%20Tourist%20Home."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold"
            >
              <MessageCircle size={15} /> WhatsApp Booking
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
