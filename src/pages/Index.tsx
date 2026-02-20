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
            Manchar - Bhimashankar Road, Manchar, Pune, Maharashtra
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up"
            style={{ animationDelay: "0.45s" }}
          >
            <a href="#booking" className="btn-gold text-sm">
              Book Your Stay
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

<a
  href="https://www.goibibo.com/hotels/hotel-details/?checkin=20260226&checkout=20260227&roomString=1-2-0&searchText=SP%20Tourist%20Home%20-%20Manchar%20Bhimashankar%20Road&locusId=RGPNQ&locusType=region&cityCode=CTGHOD&cc=IN&_uCurrency=INR&vcid=8193964046992326474&giHotelId=4353938199371849295&mmtId=202501132256023105"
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
    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAX8AAACDCAMAAABSveuDAAAA81BMVEX///8vaLLxaCQzMzMqZrIjY7HO2+2gt9mVrNK6zOUybLc7cbn0aSBOfr6Qrtbt8vj5wqxhjcQsLCyUstcnJyeYmJgjIyPY4e5nkcj1Yg3m5ub6xq24uLjyZBn1dzeMjIx7e3uoqKj86OD+9fH/+/lwcHDe5vLu7u5WVlbz9/v6yrf3fUREd7rS0tI/Pz+Dg4P95ttYhsL2lWmtwd71iVljY2PJyclLfb73nHN1lceBo9D4tpv718j3g0/G0+f1g0/71MX3ro5NTU0ZGRn2pH/0j2D2lnD1dDn2nnz5j2a2yOH3spb3o3r6v6EFW7D2XAAJCQmCW92SAAASZ0lEQVR4nO1dDVvayhIG3IAmAQRRQQ1WQBSIFkSLIEVUrD1+nv//a26+P2ZmQwK057bmfZ57y9kkQ3x3dnZmdnZJJGLEiBEjRowYMWLEiBEjRowYvx359GSy62+abACkFxHc0gSn876mXSh4svBr/yWYlHuqKA0Ko5anMSsCFKILbg0LqiSpvaFXcI4BwdKy7/9nI10QBMaSScaEZMZtzmpNXgiR+c/nHMHCqOk05wS/YPa5+Z+oLtGM5Zx2yD+Lyn++4JHAek4HQP6Tn5r/XdXHs+B0wNL8DwX/4/YsEPPvBWCDSTZNy/K/IYLn+/Q3fm7+myqk2Z4CluQ/P4TP25NwzL8HE8CSZqitAbAk/7sSlCxaDmzMvwc5wEWSqVYcsDT/SHLMP8YIspSUYv5/IzKx/v+nSCP7X16R/YcTuzOwYv49aA5gmLtuXVnW/xwBmoWRdSHm34sM8P/VVfn/k9j/D4Nmzx+mOhmgpeNfP89COY5/STQllw8muJnK5fM/PcEVIahx/oeD5lBkjCW1/zE14yaKl+Y/0dpSmZn/ZNLIXQOI+YeYjAaqpKq9raancXn+NSdovadqkrM57xJLzD9Cq6nDv0y1Cv41I2RI9jXF/IfCavgnEPMfCjH//y0+Mf91A42lZDTq4aS08gD2hWX5R4Jt1+rX8d8yvrPVmn8nH41pe392/fh4cf3SntYXk1Gfttt3rxePupTZZrtdC7i33yv4ULbLUJaOfwt+yb1n68Kv4b+5sfGcGw3LhfJwtLWxMcnPf4RAd/ZPVdah6P+XupxZPVBv7wN0eSLqLz8uTRmmEF3MjztuF6wLzAtBsst8ll5/ZH4IdmT9C/hv5oZZUc93GN+k/StKhWE/6jio3VQ/FCXlgaJ83E71S93qR8WHj01KQqN2rd2oyCk/FKXyUb2okaZoHbDh8A8Tc17+881RoadK2t1qrzDcaFKC0fpvKP7z6Vy518sOsr1COdckBQO0dsviuyCgPK4gvA9yEUZBo61pbQpBlm803rodcEmm+B/PUpQI8wElNaPGDJd/vv7vZnpi0gyZDYUTpfUNrGsL8N/aWM+KSWfEJMXB+mSOErc2hklIvfuVTN0K04U6ahc86pQftVD812YppPl+QU8zbIYi898cqlDZmCAWMlBwdP77BRFI1sxhGQn2Il0WueybArKZMGao0a0ofN5ua7W5/DemKb4EZwxUx9AIReS/tcXQUDf/0CEY61H5b2Z5grkqnO8zKIt4vhdiCGymgjS3cjGex3/9rhKo+/Zj8g3wqaLxvwtXVVwI6rNPcET++ypPsqD2EySahbnsm8/PLfDVTH8wb9ffg/mvX8xVfuu51J1/BETiH1UL+W5IbizOf45vxTUzTnZAE74h93mgGQj7c3UXGXY///VqSPo1fLz6OiAK/2noEwXxFIn/rfdAwQIxCTRZSPr15zkjyAQy7mH02Mt/aO03oPhGQHj+y63enL+YSR5TG4V/VIWB4BtaBv1htd/4bnUXPu9h7zIKewT/jeuI/TddiP/haO5fzLJuB4TnX83PVWVfzxr090LZfuf5AX8SvluAfh//m5WIz1Y9gUBo/pNSiL/YLZ+Owj8qVSQED/1uJN8P4Dyf5dFfo5VXlhUlwJ338N/l+U4yN6J4XIT/MPAM9PD8h4PPidngyLDzDxjvyIJZmBHqrwWrT98fHy87TzJncLj8NygBKUWT0PneeUop1FV5+ov4d6t8Vs0/K3gGQIt8OSEpSYOsKklUF/CmgGmVoOf2bmxerW/+oJXY5X9KJS1SP99MG1N7+0nEZcoPZwqOzj9LiqIkiSJH0ezno/PPWJBgwTMAMhTB0vqzGQKmM1ROgtGB9A1iR5G92crGZocy7y7/xPRRuW17vqF9SQgYL8i/Fv32RpO0hn55QAWszB4AUflnQnb4rAveGPZIwT3nL8oTjpgw9PRPK4MnKzagknE1GFillA5I0tQfKQtl809MH/IF+JJr3MeP9gCIxj9TRx65aeIepi7EPxN77rpJK9Gj0joOwVvE88DDz2P/iAoiElOom8otypHVf+AOcPjH1l95hTmeBuoAOWWnISLxLxT8blwLl68n2e4C/DOYY+hjn8jlD6u/iLjFY8TRDC9Q5CSP8U11HKDZ/Dfw+LnESc46uqtiW6go/AsjOIRbfaxmW9H5R+69Ht7ib7ev4e8cwcf19R/0NcQMDH1HZYbvSSTekJLb/E/RyKhMCQEvUIBi26gI/LtbGD0oIzWzPPUI/DOV2FuP5lhnC+sEJito0z6E30MYoDZMq1XpJV80Bdj87yNib6nna6j/niLz7w1uXaBxzga7UfkXqQRlC4Xb9m2IWEaoP7G1gRglb8D8y9d0vUIbThM2/8j7UW5IAagDnywrFZ5/cv4i9NSSEJ5/ViYFT+AOGtsDLSDNIJMLLZisFfD33EFep+SrJLowSrD5/wl4lav0SnsXdeC+eSF8/oeavhLERhdLTSPwzwlN0Q7WEf2FnMqAFnq+h5bCgGMiX3IqTmq3nPw/dI1k7D4Z6PLGSYT8J/1q6M+0fJHF1t+9AFtD9AysIRiNC052uY80CE3A//hpUX5yXqV2SfOPwgf5jjZgKMcdmf8kbxUJ8WmqaWj+eR2beIY3Zo1ptg++zhcZe4H2NkvoRsj/C+dVePyPoV1SyLoUIsltf1Vo/kVeBheqqZWqDM2/wDtYqAkU3dobhfiXOALgDqikCNfBoF+uvHFehcs/oJ/PP5yAlTvzQmj+sYtuATrakfnnro2oofjnLq6koaFikH9YVqLsc96Exz9y/7n8w0BPmZmGKiz/TOXxn4Z/ZXll/MNXMPlHDi/nzdBEjSaK7hMgpU0KCuAfrQtzJGD+I+o/7f3raP4y/gck/9DhZbwCE+woQf7HkP8p503C8x/a/kS0/3z+YZzzf6P/yP4g+w+nz+j6D+iPMP9G9H/4/EP7z/5f7D8K4EQYaHQ7gBSu/ef4/6H9HyRgdfzDFBwbrYj/fDj++f4PVAx0I5p/ef4nr/6zi/x/joQuHCiy5Wotzz/y/801+OX5RxP7gOafcfz/Z8h/FqbpGkArufHXmJd/Q/EvJ4JG+YeUZeqW939gKYJlZZfnH8VfBXJgceMveLYRkacA8Zf8nbOtApWYRM3/wDyp/GT109LxVxMmQKWI+R8u/1u0YcNuJR1Ao3IxYYju+QfSQpvvBqoP5eY/PaUNXkABcse6EJ5/jpVNw5WqqPlPbnEgzDPb4RNa2ZLIbRYwfPYWJ9mAq4fyJZm+wYv0/Pz/NSVgjFbJXq0r4fNvZJKdcActdzx8/odTGoXddzv/j/LPZGYcmi8qgX4D7UqFWH4MWn8k1r+oCQCtEjvfs2z+OY8OELK0LML6C23ZUPrT9gDw+lePeh4VCxMZFKS+lP2u4/oFd/0XdY1yjTsAb9+oRl9/p6c5vEyYico/YRc0pFV4m2O+8cooUWAOxyU9zhCxygXqgFeqwsqeKF6xaUJBHK7wXaT+hPRAm3gxsRWVf3L5F1t552QufIkIwfD5Z6T+wLhW3+zS9c0BtevA+qs6ro+rtP0joH6Lx88i9VesjDqAqPKwtSzK+nsWdUALOj/eZTJcrs6gd5BGBVjOwaY+TIniwOqLy1/9pkNWgLqOEipt0Drg2jOLNDZx/duC9YeoA4gCrIXq31gW6m8OC1ad1UPk8uqxrXevaX4Llw/RkzS190KWv1+P9S5oTF9vOTXMLv9oCUC/+nS5X7f675Kq/3RNVKT6K6CoGWI7khMmRKu/GviMQ7OAb/F672T9Z3ZovVwzl8X1n7SRo1xLnT/l46MiVz4+uBXoLv91PAPoDFc+5GqnqnxQ+yoXrz9ngprZbeZb+eZuuoz2oSYXr39mQra/a2hwvjkpUxW4orf+mdqJw4R3QVIHkvYPcfWdE2WM5229m8d/osYr8+fV/8veGruo9c/6rujCsJyVyDJlJi1c/8+SUmFdw1Alt+K5s68OXHZnS+FUbQsDmn6iBCUq/9iJnQNflnuB+n/+JockW2T/i3uLIJi/mEFcArnLiPtfPHqBEGHvIs0/vQODT/+r1z1a6f4Lb5JutfsvhJy/dieP6h4D30vi7X5J6GtYcy2Q3HmCLQvvf1T8GdKV8u91sVfKP5Ng6dTuIIIYTumehZt5/MtPb3P2XxMePo/+W39wsEr+fSmilfJPVIjmQ+zas745yUld2ZgzBchKe975D7jCn0c/zE5E2P84d5Oo7wiIlfJP6W8T1YFyXksM3H2d0BfHgzpAVt7mn39Sn32E8KOUygwmhyLUHwbvfk8K/uWlFe4/FUbkGSb5AnliB3xYDHEQ0yZ/q6mc2gx1/k+tE3z6jN6RHZxdjcB/Puj0B7Q7IMr+6zmHyHDNR2b+mBRx0oRAfZ/nBSkd3VvE/OOV+tpd8Pk/SvWGWF2Lcv7DJMAnRXtjotTfPgfwyEQyPWoiPRKDrBljveeQR2CNL4jt1rKimEcmofrz6hSLaHRfUpw925og+YVcmYx0/kmeCnkN9kV0Alak+uemwD19Jth8tCZDkRcyCGzQj3AAWfui42NP4+zpwlJzuH4ld+iF4vrdRUcGfaD/d+canvtjA/DvxjloXUVfvc6PiFMI9OO1cXgD+Q8+f2/SI0lkEjzWCSOdK6jwUCjtv8XeaN68C1HbnFXdkweqP1x7AbdJypdcIfXNm5++0dL5edPmnwLK13/4+5vmKnd66N9ezoTkIEeltgL0HxyMKOqtrT7atq71ayHcj642+5myqm/dFpPGD3pKvVxmoV9VbXS7+smdF9ezt27Xo7Ewyazw+ddQ73a7082bl5eb/XG3Wws8RXSS2/LDnq6auwDWhVY612Pv73qqQHh/f8+WM/QEtwvkOp3UL5T9sBKb6dFAP8fQ6ZZ3abgR3nzktffd6Ge2Mv3ntPOuq0IdbpOs0Lu8fh/S/Uwu01/oJ4ED0OoPy9bhk8OAjMFvB9wmmfoIOtL2z4auyM2ljhBePfAu7f/6jT4VcJVzoPmPsVrUYZUct8o/xq8AWmD0HSAWY0nUbwIn0wauP+HscY+xEGqpTpvvolPFb09UkWKMBVGrKvLtHW1RGm/EyopTOxtjFahV5ZRcUaovMFBt1NpVonyEV+L/92NPx4mnoYFafJfsCye8mwzUzAoUWZEfX9rTqZ4x6HbH0+nmrEqeS8zb4vWX4+zg8PS8uHZ+tX3mtHzVW+6/HH2z2f22reMssXfw9V679WBPa9s7Oj4vWp8p1JwKICPt9vT99vL2e7XKSyUrP5f7YZ4/FIf3xVJxTUPx4avZ8tVpKZ1/tcjdfiiVSg9HJ8drJf1C8fgk8e3UuMv4TKIGKrDM32zhQXlc8Ed5/micXO2s2Sh+hS1ra6VzswO2Ddq370t2+/FZseh8pmVD/gOhfErX/+TYJLFY2ikVS1+NFpNivcG4cmp0gMH/2v1accfqgfP7ovO5SFugKPxTK7ifAEcmx2tXRwdHpzs6/wcGp8Xz7YOje/PioW6WTf7XiscHh+f2cDk92D43bikdkcIj8F+5/Izanzgxyb4y9ffsQGsxqf1imPRDsyv0adnif1u/zbZWWr/sGZ1R2ialh+ZfrvB/xuuvhmVVPObDHBD35oxqWqeSw3/x1Gj/aky75j0HO87EgRCWf6X6OR1Pm8lDb4vOc8nm0+gNQ7tN/s32I+OzOenuPRjDhZQejn+lSv5812fA3pXO747XffyitzzYgcDBms20wb9l5706v7cTwH+IH46qyGBX2GfCmTHDFr38GxbnwW4x+T9NEPyXzFETxH/9rhP0Swt6YNy5+7zs6/wbs+c8/kn9D8G/hs1Zp6rg323UqK/I1csX3qlAnwRnp4Z993rvhv3Z+Wb9l8G/wfSC/Cca3fH05rqjVCqKg0pFvp21x93P6fN40DC03ee9GPOvw+eh0RuaW7ow/+b36L+ZPN5/u7l7edtvj5f+CeY/HntHB8a/h6ZX/829cmD4n+fmBGzapzXH/1yU/xg+nHzZKZaOdatzZka49wd6tvlsW6fUMEnF4zO9wfxsxGIx/ytDw7AqpSuH1rVi8f706vT8wZt/0BvM3jGGSsz/yrB378a4ZgRgdEHRDLtODotOgye3E/O/MpwYnFu5hL3jkp1GtsLekyO3Rc/DmQ/F/K8O39ZKxaKdszzZPt8pGig9WFwfXD2UrJYre2re/rdUKv1r8a9/frD4/3dH+/zl9/4BfzrOjo+PPT7Pty/HOo7cOOzk0GjZdlv2DnSYkcKJ8fkMfY4RI0aMGDFixIgRI0aMGDFixPgN+B8bvxtLzHL7mwAAAABJRU5ErkJggg=="
    alt="Book on Agoda"
    style={{
      height: "28px",
      width: "auto",
      display: "block",
    }}
  />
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
