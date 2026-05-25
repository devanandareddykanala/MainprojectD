import Footer from "@/components/Footer";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const ACCENT = "#1B5E20";

const brands = [
  {
    name: "Develvyn Scoops",
    tagline: "Real Cream, Real Taste.",
    color: "#E91E63",
    tint: "#FCE4EC",
    href: "/scoops",
  },
  {
    name: "Develvyn Jamun Resort",
    tagline: "Reconnect with Nature, Reconnect with Family.",
    color: "#00695C",
    tint: "#E0F2F1",
    href: "/resort",
  },
  {
    name: "Develvyn Farmmart",
    tagline: "Your Family Farmfresh Mart.",
    color: "#E65100",
    tint: "#FFF3E0",
    href: "/farmmart",
  },
  {
    name: "Develvyn Food Hub",
    tagline: "Drive In Hungry, Drive Out Happy.",
    color: "#F57F17",
    tint: "#FFF8E1",
    href: "/foodhub",
  },
  {
    name: "Develvyn Pure & Raw",
    tagline: "Purely Bottled, Rawly Squeezed.",
    color: "#0277BD",
    tint: "#E1F5FE",
    href: "/pureandraw",
  },
  {
    name: "Develvyn Group LLP",
    tagline: "Strong Roots. Endless Possibilities.",
    color: "#1B5E20",
    tint: "#E8F5E9",
    href: "/about",
  },
];

export default function CorporatePage() {
  const [pullRefreshing, setPullRefreshing] = useState(false);
  const touchStartY = useRef(0);

  useEffect(() => {
    document.title =
      "Develvyn Group LLP — Our Family Farm Estate | Galiveedu, Andhra Pradesh";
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
      data-ocid="corporate.page"
    >
      {pullRefreshing && (
        <div className="fixed inset-0 z-[90] bg-[#FDFAF4]/80 flex items-center justify-center backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3">
            <img
              src="/assets/logo.png"
              alt="Develvyn"
              className="w-14 h-14 rounded-2xl animate-spin"
            />
            <p className="text-[#1B5E20] font-semibold text-sm">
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
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80"
          alt="Develvyn Group — green farm fields at golden hour"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 max-w-3xl mx-auto px-4 pb-12 pt-20"
        >
          <div className="mb-4">
            <img
              src="/assets/logo.png"
              alt="Develvyn Group LLP"
              className="w-16 h-16 mx-auto rounded-2xl shadow-2xl ring-4 ring-white/30"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3 drop-shadow-lg">
            Develvyn Group LLP
          </h1>
          <p
            className="text-xl md:text-2xl font-medium mb-3 opacity-90"
            style={{ color: "#A5D6A7" }}
          >
            Strong Roots. Endless Possibilities.
          </p>
          <p className="text-base opacity-80">
            A family-owned multi-venture farm estate in Galiveedu, Annamayya
            District, Andhra Pradesh.
          </p>
        </motion.div>
      </section>

      {/* Our Family Story */}
      <section
        className="max-w-5xl mx-auto px-4 py-12"
        id="our-story"
        data-ocid="corporate.story.section"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold mb-4" style={{ color: ACCENT }}>
              Our Family Story
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Develvyn Group LLP was born from the red soil of Galiveedu, a
              small mandal in Annamayya District, Andhra Pradesh, where our
              family has lived and farmed for generations. Seated beside the
              Galiveedu-to-Rayachoti highway, our estate has grown into a family
              of six thriving ventures — from artisan ice cream and farm-fresh
              produce to agro-tourism and natural beverages. We believe in
              strong roots, honest work, and the endless possibilities that come
              when you stay true to the land.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="rounded-2xl overflow-hidden shadow-md"
          >
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80"
              alt="Develvyn farm estate"
              className="w-full h-64 object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Galiveedu Land History */}
      <section
        className="py-12"
        id="land-history"
        style={{ backgroundColor: "#F1F8E9" }}
        data-ocid="corporate.history.section"
      >
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold mb-4" style={{ color: ACCENT }}>
                The Galiveedu Land History
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Galiveedu Mandal, part of the Annamayya District in Andhra
                Pradesh, is a land of rolling hills, fertile soil, and deep
                agricultural heritage. Situated near the Galiveedu-to-Rayachoti
                highway (NH 18 corridor), our estate spans several acres of
                working farmland — orchards, poultry, dairy, and more. The name
                'Develvyn' represents our vision: to develop the potential of
                this land and give back to the local community through
                sustainable, honest enterprise.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="bg-white/80 backdrop-blur border border-white/60 rounded-2xl p-5 shadow-sm"
            >
              <p className="font-bold text-[#1B5E20] mb-2 text-sm">
                📍 Our Location
              </p>
              <p className="text-gray-700 text-sm mb-1">
                Galiveedu Mandal, Annamayya District, AP 516267
              </p>
              <p className="text-gray-600 text-sm mb-3">
                Beside the Galiveedu-to-Rayachoti Highway
              </p>
              <p className="text-gray-600 text-xs mb-3">
                GPS: 14.0230°N, 78.5060°E
              </p>
              <a
                href="https://maps.google.com/?q=14.0230,78.5060"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="corporate.maps_button"
                className="inline-block px-4 py-2 rounded-full text-white text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: ACCENT }}
              >
                Open in Google Maps
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* All 6 Brands */}
      <section
        className="max-w-5xl mx-auto px-4 py-12"
        data-ocid="corporate.brands.section"
      >
        <h2 className="text-2xl font-bold text-[#1B5E20] mb-6">
          Our Family of Brands
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {brands.map((brand, i) => (
            <motion.a
              key={brand.name}
              href={brand.href}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.07 * i }}
              className="rounded-2xl p-4 shadow-sm border border-white/60 hover:shadow-md transition-shadow block"
              style={{ backgroundColor: brand.tint }}
              data-ocid={`corporate.brand.item.${i + 1}`}
            >
              <p
                className="font-bold text-sm mb-1"
                style={{ color: brand.color }}
              >
                {brand.name}
              </p>
              <p className="text-xs text-gray-600 leading-snug">
                {brand.tagline}
              </p>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Legal Links */}
      <section className="max-w-4xl mx-auto px-4 pb-12">
        <div className="bg-white/80 backdrop-blur border border-white/60 rounded-2xl p-5 shadow-sm">
          <p className="font-bold text-[#1B5E20] mb-3">Legal</p>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Privacy Policy", href: "/legal/privacy" },
              { label: "Terms & Conditions", href: "/legal/terms" },
              { label: "Refund Policy", href: "/legal/refund" },
              { label: "Cookie Policy", href: "/legal/cookies" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1.5 rounded-full border text-sm font-medium transition-colors hover:bg-[#E8F5E9]"
                style={{ borderColor: ACCENT, color: ACCENT }}
                data-ocid={`corporate.legal.${link.label.toLowerCase().replace(/[^a-z0-9]/g, "_")}`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs text-gray-500">
            A Unit of Develvyn Group LLP
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
