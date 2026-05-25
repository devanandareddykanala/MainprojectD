import Footer from "@/components/Footer";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const ACCENT = "#F57F17";

const categories = ["Breakfast", "Meals", "Snacks", "Beverages"];

const menuItems = [
  {
    name: "Idli",
    price: "₹40",
    category: "Breakfast",
    img: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=300&q=80",
    weekend: false,
  },
  {
    name: "Dosa",
    price: "₹50 – ₹80",
    category: "Breakfast",
    img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&q=80",
    weekend: false,
  },
  {
    name: "Meals",
    price: "₹120 – ₹150",
    category: "Meals",
    img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&q=80",
    weekend: false,
  },
  {
    name: "Chicken Biryani",
    price: "₹130 – ₹180",
    category: "Meals",
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&q=80",
    weekend: true,
  },
  {
    name: "Lassi",
    price: "₹30",
    category: "Beverages",
    img: "https://images.unsplash.com/photo-1571167366136-b57e23a11a63?w=300&q=80",
    weekend: false,
  },
  {
    name: "Buttermilk",
    price: "₹20",
    category: "Beverages",
    img: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=300&q=80",
    weekend: false,
  },
];

const isWeekend = () => {
  const day = new Date().getDay();
  return day === 0 || day === 5 || day === 6; // Sun, Fri, Sat
};

export default function FoodHubPage() {
  const [activeTab, setActiveTab] = useState("Breakfast");
  const [pullRefreshing, setPullRefreshing] = useState(false);
  const [dots, setDots] = useState([false, false, false]);
  const touchStartY = useRef(0);
  const weekend = isWeekend();

  useEffect(() => {
    document.title =
      "Develvyn Food Hub — Drive In Hungry, Drive Out Happy | Galiveedu, AP";
  }, []);

  // Steam animation: stagger dots
  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => {
        const next = [...prev];
        const idx = next.findIndex((d) => !d);
        if (idx === -1) return [false, false, false];
        next[idx] = true;
        return next;
      });
    }, 300);
    return () => clearInterval(interval);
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

  const filtered = menuItems.filter((item) => item.category === activeTab);

  return (
    <div
      className="bg-[#FDFAF4] min-h-screen pb-20"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      data-ocid="foodhub.page"
    >
      {pullRefreshing && (
        <div className="fixed inset-0 z-[90] bg-[#FDFAF4]/80 flex items-center justify-center backdrop-blur-sm">
          <div className="flex flex-col items-center gap-2">
            <div className="flex gap-1 items-end">
              {dots.map((lit, idx) => (
                <span
                  key={`steam-dot-active-${idx}-${lit ? "on" : "off"}`}
                  className="block w-2 rounded-full transition-all duration-300"
                  style={{
                    height: lit ? "20px" : "8px",
                    backgroundColor: ACCENT,
                    opacity: lit ? 1 : 0.3,
                  }}
                />
              ))}
            </div>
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
          src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1920&q=80"
          alt="Develvyn Food Hub"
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
            Develvyn Food Hub
          </h1>
          <p
            className="text-xl md:text-2xl font-medium mb-3 opacity-90"
            style={{ color: "#FFE082" }}
          >
            Drive In Hungry, Drive Out Happy.
          </p>
          <p className="text-base opacity-80">
            Fresh home-style meals, highway restaurant beside the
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
            <span className="text-3xl">🍽️</span>
            <h2 className="text-xl font-bold text-[#1B5E20]">
              About Develvyn Food Hub
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed">
            A highway drive-in restaurant serving fresh South Indian home-style
            meals, hot tiffins, farm-fresh lassis, and buttermilk. Located right
            on the Galiveedu-to-Rayachoti highway — stop in, fuel up, and drive
            out happy.
          </p>
          <p className="mt-3 text-sm font-medium" style={{ color: ACCENT }}>
            🕗 Open 8 AM – 8 PM daily
            {weekend && " | 🎉 Weekend Specials Available Today!"}
          </p>
        </motion.div>
      </section>

      {/* Menu Tabs */}
      <section
        className="max-w-5xl mx-auto px-4 pb-4"
        data-ocid="foodhub.categories.section"
      >
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveTab(cat)}
              data-ocid={`foodhub.category.tab.${cat.toLowerCase()}`}
              className="flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors border"
              style={{
                backgroundColor: activeTab === cat ? ACCENT : "transparent",
                color: activeTab === cat ? "#fff" : ACCENT,
                borderColor: ACCENT,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Menu Grid */}
      <section
        className="max-w-5xl mx-auto px-4 pb-10"
        data-ocid="foodhub.menu.section"
      >
        {filtered.length === 0 ? (
          <p className="text-gray-500 text-sm py-8 text-center">
            No items in this category yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {filtered.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.07 * i }}
                className="bg-white/80 backdrop-blur border border-white/60 rounded-2xl overflow-hidden shadow-sm"
                data-ocid={`foodhub.menu.item.${i + 1}`}
              >
                <div className="h-32 overflow-hidden relative">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  {item.weekend && weekend && (
                    <span className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Weekend Special
                    </span>
                  )}
                </div>
                <div className="p-3">
                  <h3 className="font-bold text-sm text-gray-900 mb-1">
                    {item.name}
                  </h3>
                  <p className="text-xs font-bold" style={{ color: ACCENT }}>
                    {item.price}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* WhatsApp Order CTA */}
      <section className="max-w-4xl mx-auto px-4 pb-12">
        <div
          className="rounded-2xl p-6 text-white text-center"
          style={{ background: `linear-gradient(135deg, ${ACCENT}, #FF8F00)` }}
        >
          <p className="font-bold text-lg mb-1">Order via WhatsApp</p>
          <p className="text-sm opacity-90 mb-4">
            WhatsApp cart coming in Phase 5. Pre-order your meal now and we'll
            have it ready when you arrive.
          </p>
          <a
            href="https://wa.me/918897117395"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="foodhub.whatsapp_order_button"
            className="inline-block bg-white font-bold px-6 py-2.5 rounded-full text-sm transition-opacity hover:opacity-90"
            style={{ color: ACCENT }}
          >
            Pre-order via WhatsApp
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
