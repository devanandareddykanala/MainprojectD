import AboutUs from "@/components/AboutUs";
import BrandCards from "@/components/BrandCards";
import Careers from "@/components/Careers";
import Footer from "@/components/Footer";
import LiveClock from "@/components/LiveClock";
import SeasonalBanner from "@/components/SeasonalBanner";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export default function HomePage() {
  const [pullRefreshing, setPullRefreshing] = useState(false);
  const touchStartY = useRef(0);

  useEffect(() => {
    document.title =
      "Develvyn Group LLP — Strong Roots. Endless Possibilities. | Galiveedu, AP";
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const delta = e.touches[0].clientY - touchStartY.current;
    if (delta > 80 && window.scrollY === 0 && !pullRefreshing) {
      setPullRefreshing(true);
      setTimeout(() => {
        setPullRefreshing(false);
        window.location.reload();
      }, 1200);
    }
  };

  return (
    <div
      className="bg-[#FDFAF4] min-h-screen"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
    >
      {pullRefreshing && (
        <div className="fixed inset-0 z-[90] bg-[#FDFAF4]/80 flex items-center justify-center backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3">
            <img
              src="/assets/logo.png"
              alt="Develvyn"
              className="w-16 h-16 rounded-2xl animate-spin"
            />
            <p className="text-[#1B5E20] font-semibold text-sm">
              Refreshing...
            </p>
          </div>
        </div>
      )}

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {/* Hero Section */}
        <section
          id="home"
          data-ocid="hero.section"
          className="relative flex items-end justify-center text-white text-center pt-14 lg:pt-16 overflow-hidden"
          style={{ minHeight: "80vh" }}
        >
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80"
            alt="Develvyn Farm Estate — lush green fields"
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => {
              const section = e.currentTarget.parentElement;
              if (section) {
                section.style.background =
                  "linear-gradient(135deg, #1B5E20, #2E7D32, #388E3C)";
              }
              e.currentTarget.style.display = "none";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/10" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 pb-16 pt-32">
            <div className="mb-6">
              <img
                src="/assets/logo.png"
                alt="Develvyn Group LLP"
                className="w-20 h-20 mx-auto rounded-2xl shadow-2xl ring-4 ring-white/30"
              />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight drop-shadow-lg">
              Welcome to Develvyn: Strong Roots. Endless Possibilities.
            </h1>
            <p className="text-lg md:text-xl opacity-90 mb-2 drop-shadow">
              A family farm estate in Galiveedu, Annamayya District, Andhra
              Pradesh
            </p>
            <div className="mb-8">
              <LiveClock className="text-sm opacity-70 inline-block" />
            </div>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <button
                type="button"
                data-ocid="hero.explore_button"
                className="bg-[#1B5E20] text-white font-semibold px-8 py-3 rounded-full hover:bg-[#2E7D32] transition-colors shadow-lg"
                onClick={() =>
                  document
                    .getElementById("brands")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Explore Our Brands
              </button>
              <button
                type="button"
                data-ocid="hero.directions_button"
                className="border-2 border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white/10 transition-colors"
                onClick={() =>
                  document
                    .getElementById("about")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                How to Reach Us
              </button>
            </div>
            <SeasonalBanner className="max-w-2xl mx-auto text-left" />
          </div>
        </section>

        {/* Brands Section */}
        <section
          id="brands"
          data-ocid="brands.section"
          className="py-16 bg-[#FDFAF4] scroll-mt-14 lg:scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-4">
            <BrandCards />
          </div>
        </section>

        <AboutUs />
        <Careers />
      </motion.main>

      <Footer />
    </div>
  );
}
