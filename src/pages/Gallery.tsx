import { useState } from "react";
import heroImg from "@/assets/DJI_0339.JPG.jpeg";
import standardRoomImg from "@/assets/standard-room.jpg";
import deluxeRoomImg from "@/assets/deluxe-room.jpg";
import lobbyImg from "@/assets/IMG_9281.JPG.jpeg";
import diningImg from "@/assets/DJI_0355.JPG.jpeg";
import gardenImg from "@/assets/hotel-garden.jpg";
import bhimashankarImg from "@/assets/bhimashankar.jpg";
import mountainImg from "@/assets/mountain-view.jpg";
import waterfallImg from "@/assets/waterfall.jpg";
import { X, ZoomIn } from "lucide-react";

const photos = [
  { src: heroImg, alt: "Hotel Exterior", category: "Hotel" },
  { src: lobbyImg, alt: "Hotel Lobby", category: "Hotel" },
  { src: diningImg, alt: "Dining Area", category: "Hotel" },
  { src: gardenImg, alt: "Hotel Garden", category: "Hotel" },
  { src: standardRoomImg, alt: "Standard Room", category: "Rooms" },
  { src: deluxeRoomImg, alt: "Deluxe Room", category: "Rooms" },
  { src: bhimashankarImg, alt: "Bhimashankar Temple", category: "Surroundings" },
  { src: mountainImg, alt: "Mountain View", category: "Surroundings" },
  { src: waterfallImg, alt: "Waterfall", category: "Surroundings" },
];

const categories = ["All", "Hotel", "Rooms", "Surroundings"];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<null | { src: string; alt: string }>(null);

  const filtered =
    activeCategory === "All"
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  return (
    <main className="pt-20">
      {/* Page Hero */}
      <section className="py-20 text-center" style={{ background: "hsl(var(--charcoal))" }}>
        <p className="section-label text-gold mb-3">Visual Tour</p>
        <h1 className="heading-luxury-light text-5xl md:text-6xl mb-4">Photo Gallery</h1>
        <div className="ornament max-w-xs mx-auto">
          <span className="text-gold">✦</span>
        </div>
        <p className="text-cream/70 text-sm mt-4 max-w-md mx-auto leading-relaxed">
          A glimpse into the beauty, comfort, and warmth of SP Tourist Home Lodge.
        </p>
      </section>

      <section className="section-luxury bg-background">
        <div className="max-w-7xl mx-auto">
          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium tracking-wider uppercase transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-gold text-white shadow-md"
                    : "bg-cream text-muted-foreground hover:bg-gold/10 hover:text-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((photo, idx) => (
              <div
                key={idx}
                className="gallery-item relative group h-64 cursor-pointer rounded-xl"
                onClick={() => setLightbox(photo)}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-all duration-300 rounded-xl flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-2">
                    <ZoomIn size={28} className="text-white" />
                    <p className="text-white text-sm font-medium">{photo.alt}</p>
                  </div>
                </div>
                {/* Category tag */}
                <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-xs bg-gold text-white px-2 py-1 rounded font-semibold">
                    {photo.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gold transition-colors"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X size={32} />
          </button>
          <div className="max-w-5xl max-h-[85vh] w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
            <p className="text-white/70 text-center mt-3 text-sm">{lightbox.alt}</p>
          </div>
        </div>
      )}
    </main>
  );
}
