import { motion } from "motion/react";
import GlassCard from "./GlassCard";

const brands = [
  {
    id: "scoops",
    name: "Develvyn Scoops",
    tagline: "Real Cream, Real Taste.",
    color: "#E91E63",
    emoji: "🍦",
    href: "/#/scoops",
  },
  {
    id: "resort",
    name: "Develvyn Jamun Resort",
    tagline: "Reconnect with Nature, Reconnect with Family.",
    color: "#00695C",
    emoji: "🌿",
    href: "/#/resort",
  },
  {
    id: "farmmart",
    name: "Develvyn Farmmart",
    tagline: "Your Family Farmfresh Mart.",
    color: "#E65100",
    emoji: "🌾",
    href: "/#/farmmart",
  },
  {
    id: "foodhub",
    name: "Develvyn Food Hub",
    tagline: "Drive In Hungry, Drive Out Happy.",
    color: "#F57F17",
    emoji: "🍛",
    href: "/#/foodhub",
  },
  {
    id: "pureraw",
    name: "Develvyn Pure & Raw",
    tagline: "Purely Bottled, Rawly Squeezed.",
    color: "#0277BD",
    emoji: "💧",
    href: "/#/pureandraw",
  },
  {
    id: "corporate",
    name: "Develvyn Group LLP",
    tagline: "Strong Roots. Endless Possibilities.",
    color: "#1B5E20",
    emoji: "🏢",
    href: "/#/about",
  },
];

export default function BrandCards() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-8 text-center text-[#1B5E20]">
        Our Brands
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {brands.map((brand, idx) => (
          <motion.a
            key={brand.id}
            href={brand.href}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            data-ocid={`brands.item.${idx + 1}`}
            className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer relative overflow-hidden block"
          >
            <div
              className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
              style={{ backgroundColor: brand.color }}
            />
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-3xl mb-4"
              style={{ backgroundColor: `${brand.color}18` }}
            >
              {brand.emoji}
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-1">
              {brand.name}
            </h3>
            <p className="text-gray-500 text-sm">{brand.tagline}</p>
            <div
              className="absolute bottom-4 right-4 text-lg"
              style={{ color: brand.color }}
              aria-hidden="true"
            >
              →
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
