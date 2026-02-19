import { useState } from "react";
import { Phone, MessageCircle, CreditCard, Calendar, User } from "lucide-react";

export default function BookingSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    checkin: "",
    checkout: "",
    roomType: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello SP Tourist Home! I'd like to book a room.
Name: ${form.name}
Phone: ${form.phone}
Check-in: ${form.checkin}
Check-out: ${form.checkout}
Room Type: ${form.roomType}
Message: ${form.message}`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/919011014242?text=${encoded}`, "_blank");
  };

  return (
    <section id="booking" className="section-luxury bg-cream">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-label mb-3">Reservations</p>
          <h2 className="heading-luxury mb-4">Book Your Stay</h2>
          <div className="ornament max-w-xs mx-auto">
            <span className="text-gold text-lg">✦</span>
          </div>
          <p className="text-muted-foreground max-w-md mx-auto mt-4 text-sm leading-relaxed">
            Reserve your room directly for the best rates and personal attention from our hospitality team.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Form */}
          <div className="lg:col-span-3 bg-white rounded-xl p-8 shadow-lg">
            <form onSubmit={handleWhatsApp} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="input-luxury pl-10"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 XXXXX XXXXX"
                      className="input-luxury pl-10"
                    />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2">
                    Check-in Date *
                  </label>
                  <div className="relative">
                    <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="date"
                      name="checkin"
                      value={form.checkin}
                      onChange={handleChange}
                      required
                      className="input-luxury pl-10"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2">
                    Check-out Date *
                  </label>
                  <div className="relative">
                    <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="date"
                      name="checkout"
                      value={form.checkout}
                      onChange={handleChange}
                      required
                      className="input-luxury pl-10"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2">
                  Room Type *
                </label>
                <select
                  name="roomType"
                  value={form.roomType}
                  onChange={handleChange}
                  required
                  className="input-luxury"
                >
                  <option value="">Select room type</option>
                  <option value="Standard Room">Standard Room</option>
                  <option value="Deluxe Room">Deluxe Room</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2">
                  Special Requests
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Any special requests or questions..."
                  className="input-luxury resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button type="submit" className="btn-gold flex-1 justify-center text-sm">
                  <MessageCircle size={16} />
                  Book via WhatsApp
                </button>
                <a
                  href="tel:+919011014242"
                  className="btn-outline-gold flex-1 justify-center text-sm text-center"
                >
                  <Phone size={16} />
                  Call to Book
                </a>
              </div>
            </form>
          </div>

          {/* Info Cards */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                  <Phone size={18} className="text-gold" />
                </div>
                <div>
                  <p className="font-semibold text-charcoal text-sm">Direct Call</p>
                  <p className="text-xs text-muted-foreground">Available 24/7</p>
                </div>
              </div>
              <a href="tel:+919011014242" className="text-gold font-semibold text-lg hover:underline">
                +91 90110 14242
              </a>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <MessageCircle size={18} className="text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-charcoal text-sm">WhatsApp Booking</p>
                  <p className="text-xs text-muted-foreground">Instant confirmation</p>
                </div>
              </div>
              <a
                href="https://wa.me/919011014242"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 font-semibold text-lg hover:underline"
              >
                Chat on WhatsApp →
              </a>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <CreditCard size={18} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-charcoal text-sm">Online Payment</p>
                  <p className="text-xs text-muted-foreground">UPI, Cards & Net Banking</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Secure online payment options available upon confirmation.
              </p>
              <div className="flex gap-2 mt-3">
                <span className="text-xs bg-muted px-2 py-1 rounded">UPI</span>
                <span className="text-xs bg-muted px-2 py-1 rounded">Visa</span>
                <span className="text-xs bg-muted px-2 py-1 rounded">Mastercard</span>
                <span className="text-xs bg-muted px-2 py-1 rounded">NetBanking</span>
              </div>
            </div>

            <div className="bg-charcoal rounded-xl p-6 text-cream">
              <p className="section-label text-gold mb-2">Check-in Policy</p>
              <ul className="text-sm text-cream/70 space-y-2">
                <li>• Check-in: 12:00 PM onwards</li>
                <li>• Check-out: 11:00 AM</li>
                <li>• Early check-in subject to availability</li>
                <li>• Valid ID proof required</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
