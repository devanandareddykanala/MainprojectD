import Footer from "@/components/Footer";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const ACCENT = "#0277BD";

const categories = ["Water", "Juices", "Ragi Malt", "Buttermilk"];

const products = [
  {
    name: "Sugarcane Juice",
    price: "300ml — ₹30",
    category: "Juices",
    img: "https://images.unsplash.com/photo-1625938144755-652e08e359b7?w=300&q=80",
  },
  {
    name: "Fruit Juice",
    price: "300ml — ₹50",
    category: "Juices",
    img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300&q=80",
  },
  {
    name: "Ragi Malt",
    price: "300ml — ₹40",
    category: "Ragi Malt",
    img: "https://images.unsplash.com/photo-1571167366136-b57e23a11a63?w=300&q=80",
  },
  {
    name: "Coconut Water",
    price: "₹50",
    category: "Juices",
    img: "https://images.unsplash.com/photo-1548305842-35b48e1a0d1e?w=300&q=80",
  },
  {
    name: "Bottled Water",
    price: "500ml — ₹15",
    category: "Water",
    img: "https://images.unsplash.com/photo-1548516173-3cabfa4607e9?w=300&q=80",
  },
  {
    name: "Buttermilk",
    price: "300ml — ₹20",
    category: "Buttermilk",
    img: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=300&q=80",
  },
];

export default function PureAndRawPage() {
  const [activeTab, setActiveTab] = useState("Juices");
  const [ripple, setRipple] = useState(false);
  const [pullRefreshing, setPullRefreshing] = useState(false);
  const touchStartY = useRef(0);

  useEffect(() => {
    document.title =
      "Develvyn Pure & Raw — Natural Water & Juices | Galiveedu, AP";
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    const delta = e.touches[0].clientY - touchStartY.current;
    if (delta > 80 && window.scrollY === 0 && !pullRefreshing) {
      setPullRefreshing(true);
      setRipple(true);
      setTimeout(() => {
        setPullRefreshing(false);
        setRipple(false);
      }, 1200);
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
      data-ocid="pureandraw.page"
    >
      {pullRefreshing && (
        <div className="fixed inset-0 z-[90] bg-[#FDFAF4]/80 flex items-center justify-center backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3">
            {/* Water ripple concentric circles */}
            <div className="relative w-16 h-16 flex items-center justify-center">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="absolute rounded-full border-2"
                  style={{
                    borderColor: ACCENT,
                    width: `${(i + 1) * 20}px`,
                    height: `${(i + 1) * 20}px`,
                    opacity: ripple ? 1 - i * 0.3 : 0,
                    transform: ripple ? "scale(1.5)" : "scale(0.8)",
                    transition: `all ${0.4 + i * 0.2}s ease-out`,
                  }}
                />
              ))}
              <span className="text-2xl">💧</span>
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
          src="https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=1920&q=80"
          alt="Develvyn Pure & Raw beverages"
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
            Develvyn Pure & Raw
          </h1>
          <p
            className="text-xl md:text-2xl font-medium mb-3 opacity-90"
            style={{ color: "#B3E5FC" }}
          >
            Purely Bottled, Rawly Squeezed.
          </p>
          <p className="text-base opacity-80">
            Natural packaged water and farm-fresh raw juices from Galiveedu.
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
            <span className="text-3xl">💧</span>
            <h2 className="text-xl font-bold text-[#1B5E20]">
              About Develvyn Pure & Raw
            </h2>
          </div>
          <p className="text-gray-700 leading-relaxed">
            From sugarcane juice to ragi malt and natural packaged water — every
            bottle is filled fresh from our farm. No artificial flavours, no
            added preservatives. Farm to bottle, the honest way. Available
            in-store and for bulk wholesale orders.
          </p>
          <p className="mt-3 text-sm font-medium" style={{ color: ACCENT }}>
            🕗 Open 8 AM – 8 PM | Wholesale & B2B inquiries welcome
          </p>
        </motion.div>
      </section>

      {/* Tabs */}
      <section
        className="max-w-5xl mx-auto px-4 pb-4"
        data-ocid="pureandraw.categories.section"
      >
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveTab(cat)}
              data-ocid={`pureandraw.category.tab.${cat.toLowerCase().replace(/[^a-z0-9]/g, "_")}`}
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

      {/* Products */}
      <section
        className="max-w-5xl mx-auto px-4 pb-10"
        data-ocid="pureandraw.products.section"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {filtered.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.07 * i }}
              className="bg-white/80 backdrop-blur border border-white/60 rounded-2xl overflow-hidden shadow-sm"
              data-ocid={`pureandraw.product.item.${i + 1}`}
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
                <p className="text-xs font-bold" style={{ color: ACCENT }}>
                  {product.price}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* B2B CTA */}
      <section className="max-w-4xl mx-auto px-4 pb-12">
        <div
          className="rounded-2xl p-6 text-white text-center"
          style={{ background: `linear-gradient(135deg, ${ACCENT}, #039BE5)` }}
        >
          <p className="font-bold text-lg mb-1">Wholesale & B2B Bulk Orders</p>
          <p className="text-sm opacity-90 mb-4">
            Hotels, restaurants, events, and retailers — contact us for bulk
            pricing on water, juices, and beverages.
          </p>
          <a
            href="https://wa.me/918897117395"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="pureandraw.b2b_button"
            className="inline-block bg-white font-bold px-6 py-2.5 rounded-full text-sm transition-opacity hover:opacity-90"
            style={{ color: ACCENT }}
          >
            Wholesale / B2B Bulk Inquiry via WhatsApp
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
