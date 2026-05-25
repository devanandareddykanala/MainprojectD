import Footer from "@/components/Footer";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const ACCENT = "#00695C";

const stays = [
  {
    name: "Wooden Villa",
    desc: "Private wooden villa with 2 rooms, en-suite bath, verandah with farm views.",
    price: "₹2,500 / night",
    detail: "Capacity: 4 guests",
    img: "https://images.unsplash.com/photo-1480926965639-9b5f9f5af7ce?w=400&q=80",
  },
  {
    name: "Luxury Tent",
    desc: "Premium glamping tent with real beds, linen, and private bonfire / BBQ pit.",
    price: "₹1,500 / night",
    detail: "Capacity: 2 guests",
    img: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400&q=80",
  },
  {
    name: "Day Visit",
    desc: "Explore the farm, koi pond, orchard track, and join a guided activity session.",
    price: "₹250 / person",
    detail: "8 AM – 6 PM",
    img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&q=80",
  },
];

const experiences = [
  {
    emoji: "🐟",
    title: "Koi Pond Walk",
    desc: "Stroll along our large stone Koi fish pond at sunrise or sunset.",
  },
  {
    emoji: "🌿",
    title: "Orchard Trail (400m)",
    desc: "A guided walk through our orchard — mangoes, coconuts, and seasonal fruits.",
  },
  {
    emoji: "🔥",
    title: "Bonfire & BBQ Night",
    desc: "Private bonfire pit with freshly caught and grilled farm produce.",
  },
];

export default function ResortPage() {
  const [pullRefreshing, setPullRefreshing] = useState(false);
  const touchStartY = useRef(0);

  useEffect(() => {
    document.title =
      "Develvyn Jamun Resort — Agro-Tourism Farm Stay | Galiveedu, AP";
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    const delta = e.touches[0].clientY - touchStartY.current;
    if (delta > 80 && window.scrollY === 0 && !pullRefreshing) {
      setPullRefreshing(true);
      setTimeout(() => setPullRefreshing(false), 1200);
    }
  };

  return (
    <div
      className="bg-[#FDFAF4] min-h-screen pb-20"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      data-ocid="resort.page"
    >
      {pullRefreshing && (
        <div className="fixed inset-0 z-[90] bg-[#FDFAF4]/80 flex items-center justify-center backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3">
            <span className="text-5xl animate-spin">🍃</span>
            <p className="font-semibold text-sm" style={{ color: ACCENT }}>
              Refreshing...
            </p>
          </div>
        </div>
      )}

      {/* Hero */}
      <section
        className="relative flex items-end justify-center text-white text-center pt-14 lg:pt-16 overflow-hidden"
        style={{ minHeight: "60vh" }}
      >
        <img
          src="https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=1920&q=80"
          alt="Develvyn Jamun Resort farm cottage"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 max-w-3xl mx-auto px-4 pb-12 pt-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-3 drop-shadow-lg">
            Develvyn Jamun Resort
          </h1>
          <p
            className="text-xl md:text-2xl font-medium mb-3 opacity-90"
            style={{ color: "#B2DFDB" }}
          >
            Reconnect with Nature, Reconnect with Family.
          </p>
          <p className="text-base opacity-80">
            Agro-tourism resort on our family estate beside the
            Galiveedu-to-Rayachoti highway.
          </p>
        </motion.div>
      </section>

      {/* Intro */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="bg-white/80 backdrop-blur border border-white/60 rounded-2xl p-6 shadow-sm"
          style={{ borderLeft: `4px solid ${ACCENT}` }}
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🌿</span>
            <h2 className="text-xl font-bold text-[#1B5E20]">
              About Develvyn Jamun Resort
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed">
            Set on our family estate in Galiveedu, Develvyn Jamun Resort blends
            agro-tourism with genuine farm hospitality. Stay in a handcrafted
            wooden villa or a luxury glamping tent, explore 32+ curated farm
            experiences, and reconnect with nature by the Galiveedu-to-Rayachoti
            highway.
          </p>
          <p className="mt-3 text-sm font-medium" style={{ color: ACCENT }}>
            🕐 Check-in 2 PM | Check-out 11 AM | ₹500 deposit to confirm booking
          </p>
        </motion.div>
      </section>

      {/* Stay Options */}
      <section
        className="max-w-5xl mx-auto px-4 pb-10"
        data-ocid="resort.stays.section"
      >
        <h2 className="text-2xl font-bold text-[#1B5E20] mb-6">Stay Options</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {stays.map((stay, i) => (
            <motion.div
              key={stay.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="bg-white/80 backdrop-blur border border-white/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              data-ocid={`resort.stay.item.${i + 1}`}
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={stay.img}
                  alt={stay.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-bold text-gray-900">{stay.name}</h3>
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full text-white whitespace-nowrap"
                    style={{ backgroundColor: ACCENT }}
                  >
                    {stay.price}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-1">{stay.detail}</p>
                <p className="text-sm text-gray-600 leading-snug">
                  {stay.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experiences */}
      <section
        className="max-w-4xl mx-auto px-4 pb-10"
        data-ocid="resort.experiences.section"
      >
        <h2 className="text-2xl font-bold text-[#1B5E20] mb-2">
          32+ Farm Experiences
        </h2>
        <p className="text-gray-600 mb-6 text-sm">
          From sunrise koi walks to bonfire dinners — something for every guest.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {experiences.map((exp, i) => (
            <div
              key={exp.title}
              className="bg-white/80 backdrop-blur border border-white/60 rounded-xl p-4 shadow-sm"
              data-ocid={`resort.experience.item.${i + 1}`}
            >
              <span className="text-3xl block mb-2">{exp.emoji}</span>
              <h3 className="font-bold text-gray-900 mb-1">{exp.title}</h3>
              <p className="text-sm text-gray-600">{exp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Booking CTA */}
      <section className="max-w-4xl mx-auto px-4 pb-12">
        <div
          className="rounded-2xl p-6 text-white text-center"
          style={{ background: `linear-gradient(135deg, ${ACCENT}, #26A69A)` }}
        >
          <p className="font-bold text-lg mb-1">Ready to book your stay?</p>
          <p className="text-sm opacity-90 mb-4">
            Availability calendar coming soon. For now, book directly via
            WhatsApp — instant confirmation.
          </p>
          <a
            href="https://wa.me/918897117395"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="resort.whatsapp_book_button"
            className="inline-block bg-white font-bold px-6 py-2.5 rounded-full text-sm transition-opacity hover:opacity-90"
            style={{ color: ACCENT }}
          >
            Book Your Stay via WhatsApp
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
