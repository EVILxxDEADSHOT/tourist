import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Gallery", href: "/gallery" },
  { label: "Attractions", href: "/attractions" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHome
          ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <Link to="/" className="flex flex-col">
            <span
              className={`font-serif text-xl md:text-2xl font-normal leading-tight transition-colors duration-300 ${
                scrolled || !isHome ? "text-charcoal" : "text-white"
              }`}
            >
              SP Tourist Home
            </span>
            <span
              className={`text-[10px] tracking-[0.3em] uppercase transition-colors duration-300 ${
                scrolled || !isHome ? "text-gold" : "text-gold-light"
              }`}
            >
              Lodge · Ambegaon · Pune
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`nav-link transition-colors duration-300 ${
                  scrolled || !isHome ? "text-charcoal hover:text-gold" : "text-white/90 hover:text-gold-light"
                } ${location.pathname === item.href ? "text-gold" : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+919011014242"
              className={`flex items-center gap-2 text-sm font-medium transition-colors duration-300 ${
                scrolled || !isHome ? "text-charcoal hover:text-gold" : "text-white/90 hover:text-gold"
              }`}
            >
              <Phone size={14} />
              <span>Call Now</span>
            </a>
            <a
  href="https://www.makemytrip.com/hotels/hotel-details/?hotelId=202501132256023105&_uCurrency=INR&checkin=02192026&checkout=02202026&city=CTGHOD&country=IN&lat=19.01506&lng=73.8922&locusId=RGPNQ&locusType=region&rank=1&regionNearByExp=3&roomStayQualifier=2e0e&rsc=1e2e0e&searchText=SP+Tourist+Home+-+Manchar+Bhimashankar+Road&topHtlId=202501132256023105&mtkeys=undefined&isPropSearch=T"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    display: "inline-block",
    backgroundColor: "#ffffff",
    padding: "8px 14px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    transition: "transform 0.2s ease",
  }}
>
  <img
    src="data:image/png;base64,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"
    alt="Book on Agoda"
    style={{
      height: "28px",
      width: "auto",
      display: "block",
      transform: "scale(1.5)",
    }}
  />
</a>
            
            <a
  href="https://www.agoda.com/en-in/sp-tourist-home-manchar-bhimashankar-road/hotel/ambegaon-in.html?countryId=35&finalPriceView=1&isShowMobileAppPrice=false&cid=1844104&numberOfBedrooms=&familyMode=false&adults=2&children=0&rooms=1&maxRooms=0&checkIn=2026-02-18&isCalendarCallout"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    display: "inline-block",
    backgroundColor: "#ffffff",
    padding: "8px 14px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    transition: "transform 0.2s ease",
  }}
>
  <img
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnofA-2BsdKWDEa9bitpAW-x_2fJpqYAVNjg&s"
    alt="Book on Agoda"
    style={{
      height: "28px",
      width: "auto",
      display: "block",
    }}
  />
</a>

          </div>

          {/* Mobile menu toggle */}
          <button
            className={`md:hidden transition-colors duration-300 ${
              scrolled || !isHome ? "text-charcoal" : "text-white"
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-border shadow-lg">
          <nav className="flex flex-col px-6 py-4 gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`text-sm font-medium tracking-wider uppercase py-2 border-b border-border last:border-0 transition-colors ${
                  location.pathname === item.href ? "text-gold" : "text-charcoal hover:text-gold"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex gap-3 pt-2">
              <a href="tel:+919011014242" className="btn-outline-gold flex-1 text-center text-xs py-2">
                📞 Call
              </a>
              <a
                href="https://wa.me/919011014242"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold flex-1 text-center text-xs py-2"
              >
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
