import Footer from "@/components/Footer";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const ACCENT = "#E91E63";

const flavors = [
  {
    name: "Vanilla Bean",
    desc: "Rich, creamy farm-fresh vanilla with real bean specks.",
    price: "From ₹65",
    img: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&q=80",
  },
  {
    name: "Strawberry Fresh",
    desc: "Bright seasonal strawberries blended into velvety cream.",
    price: "From ₹65",
    img: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400&q=80",
  },
  {
    name: "Chocolate Dream",
    desc: "Deep dark chocolate ice cream — indulgent and smooth.",
    price: "From ₹65",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80",
  },
];

export default function ScoopsPage() {
  const [pullRefreshing, setPullRefreshing] = useState(false);
  const touchStartY = useRef(0);

  useEffect(() => {
    document.title = "Develvyn Scoops — Real Cream, Real Taste | Galiveedu, AP";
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
      data-ocid="scoops.page"
    >
      {pullRefreshing && (
        <div className="fixed inset-0 z-[90] bg-[#FDFAF4]/80 flex items-center justify-center backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3">
            <span className="text-5xl animate-spin">🍦</span>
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
          src="https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=1920&q=80"
          alt="Premium ice cream"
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
            Develvyn Scoops
          </h1>
          <p
            className="text-xl md:text-2xl font-medium mb-3 opacity-90"
            style={{ color: "#FCE4EC" }}
          >
            Real Cream, Real Taste.
          </p>
          <p className="text-base opacity-80">
            Premium artisan ice cream crafted from farm-fresh ingredients in
            Galiveedu, AP.
          </p>
        </motion.div>
      </section>

      {/* Brand Intro */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="bg-white/80 backdrop-blur border border-white/60 rounded-2xl p-6 shadow-sm"
          style={{ borderLeft: `4px solid ${ACCENT}` }}
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🍦</span>
            <h2 className="text-xl font-bold text-[#1B5E20]">
              About Develvyn Scoops
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed">
            Born on our family estate in Galiveedu, Develvyn Scoops uses only
            real cream from our own buffalo and cow dairy. Every scoop is made
            fresh daily — no artificial colours, no preservatives, just honest
            dairy goodness. Visit us beside the Galiveedu-to-Rayachoti highway.
          </p>
          <p className="mt-3 text-sm font-medium" style={{ color: ACCENT }}>
            🕗 Open daily 8 AM – 8 PM
          </p>
        </motion.div>
      </section>

      {/* Featured Flavors */}
      <section
        className="max-w-5xl mx-auto px-4 pb-10"
        data-ocid="scoops.flavors.section"
      >
        <h2 className="text-2xl font-bold text-[#1B5E20] mb-6">
          Featured Flavours
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {flavors.map((flavor, i) => (
            <motion.div
              key={flavor.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="bg-white/80 backdrop-blur border border-white/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              data-ocid={`scoops.flavor.item.${i + 1}`}
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={flavor.img}
                  alt={flavor.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-bold text-gray-900">{flavor.name}</h3>
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full text-white whitespace-nowrap"
                    style={{ backgroundColor: ACCENT }}
                  >
                    {flavor.price}
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-snug">
                  {flavor.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-4xl mx-auto px-4 pb-12">
        <div
          className="rounded-2xl p-6 text-white text-center"
          style={{ background: `linear-gradient(135deg, ${ACCENT}, #F06292)` }}
        >
          <p className="font-bold text-lg mb-1">Full menu coming soon!</p>
          <p className="text-sm opacity-90 mb-4">
            Meanwhile, place your order directly via WhatsApp — party tubs,
            single scoops, and more.
          </p>
          <a
            href="https://wa.me/918897117395"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="scoops.whatsapp_order_button"
            className="inline-block bg-white font-bold px-6 py-2.5 rounded-full text-sm transition-opacity hover:opacity-90"
            style={{ color: ACCENT }}
          >
            Order via WhatsApp
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
