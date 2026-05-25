import Footer from "@/components/Footer";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const ACCENT = "#E65100";

const categories = [
  "All",
  "Vegetables",
  "Fruits",
  "Grains",
  "Eggs & Chicken",
  "Dairy",
];

const products = [
  {
    name: "Groundnut",
    price: "₹90 / kg",
    category: "Grains",
    img: "https://images.unsplash.com/photo-1567892320421-47abffc3cfa2?w=300&q=80",
  },
  {
    name: "Country Eggs (12 pcs)",
    price: "₹109",
    category: "Eggs & Chicken",
    img: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&q=80",
  },
  {
    name: "Turmeric",
    price: "₹80 / 100g",
    category: "Vegetables",
    img: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300&q=80",
  },
  {
    name: "Tomato",
    price: "₹30 / kg",
    category: "Vegetables",
    img: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=300&q=80",
  },
  {
    name: "Banana",
    price: "₹50 / dozen",
    category: "Fruits",
    img: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&q=80",
  },
  {
    name: "Ragi",
    price: "₹55 / kg",
    category: "Grains",
    img: "https://images.unsplash.com/photo-1593511668485-cc8efc82ccdb?w=300&q=80",
  },
];

export default function FarmmartPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [pullRefreshing, setPullRefreshing] = useState(false);
  const touchStartY = useRef(0);

  useEffect(() => {
    document.title =
      "Develvyn Farmmart — Farm Fresh Organic Produce | Galiveedu, AP";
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

  const filtered =
    activeTab === "All"
      ? products
      : products.filter((p) => p.category === activeTab);

  return (
    <div
      className="bg-[#FDFAF4] min-h-screen pb-20"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      data-ocid="farmmart.page"
    >
      {pullRefreshing && (
        <div className="fixed inset-0 z-[90] bg-[#FDFAF4]/80 flex items-center justify-center backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3">
            <span className="text-5xl animate-spin">🚜</span>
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
          src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1920&q=80"
          alt="Develvyn Farmmart fresh produce"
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
            Develvyn Farmmart
          </h1>
          <p
            className="text-xl md:text-2xl font-medium mb-3 opacity-90"
            style={{ color: "#FFE0B2" }}
          >
            Your Family Farmfresh Mart.
          </p>
          <p className="text-base opacity-80">
            Direct from our farm in Galiveedu — organic produce, fresh eggs,
            pure dairy, and more.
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
            <span className="text-3xl">🧺</span>
            <h2 className="text-xl font-bold text-[#1B5E20]">
              About Develvyn Farmmart
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed">
            Everything you buy from Develvyn Farmmart comes straight from our
            family estate in Galiveedu. Organic groundnuts, farm eggs, pure
            dairy, seasonal fruits, grains, and spices — all at fair farm-gate
            prices. Country chicken available on Sunday, Wednesday & Thursday.
          </p>
          <p className="mt-3 text-sm font-medium" style={{ color: ACCENT }}>
            🕗 Open 8 AM – 8 PM | Delivery: Wed & Sat within 5km
          </p>
        </motion.div>
      </section>

      {/* Category Tabs */}
      <section
        className="max-w-5xl mx-auto px-4 pb-4"
        data-ocid="farmmart.categories.section"
      >
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveTab(cat)}
              data-ocid={`farmmart.category.tab.${cat.toLowerCase().replace(/[^a-z0-9]/g, "_")}`}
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

      {/* Products Grid */}
      <section
        className="max-w-5xl mx-auto px-4 pb-10"
        data-ocid="farmmart.products.section"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4">
          {filtered.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.07 * i }}
              className="bg-white/80 backdrop-blur border border-white/60 rounded-2xl overflow-hidden shadow-sm"
              data-ocid={`farmmart.product.item.${i + 1}`}
            >
              <div className="h-32 overflow-hidden">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3">
                <h3 className="font-bold text-sm text-gray-900 mb-1">
                  {product.name}
                </h3>
                <p className="text-xs font-bold mb-2" style={{ color: ACCENT }}>
                  {product.price}
                </p>
                <button
                  type="button"
                  disabled
                  className="w-full py-1.5 text-xs font-semibold rounded-lg text-white opacity-70 cursor-not-allowed"
                  style={{ backgroundColor: ACCENT }}
                  data-ocid={`farmmart.product.cart_button.${i + 1}`}
                >
                  Coming in Phase 4
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Address */}
      <section className="max-w-4xl mx-auto px-4 pb-12">
        <div className="bg-white/80 backdrop-blur border border-white/60 rounded-2xl p-5 shadow-sm text-sm text-gray-700">
          <p className="font-semibold text-[#1B5E20] mb-1">
            📍 Develvyn Farmmart
          </p>
          <p>Galiveedu Mandal, Annamayya District, AP 516267</p>
          <p className="mt-1">Beside the Galiveedu-to-Rayachoti Highway</p>
          <a
            href="https://maps.google.com/?q=14.0230,78.5060"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 px-4 py-1.5 rounded-full text-white text-xs font-semibold"
            style={{ backgroundColor: "#1B5E20" }}
            data-ocid="farmmart.maps_button"
          >
            Get Directions
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
