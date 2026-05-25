import { useState } from "react";

interface SeasonalBannerProps {
  className?: string;
}

const SEASONAL_BANNERS = [
  {
    month: 0,
    code: "HARVEST25",
    title: "Harvest Season Sale",
    desc: "Fresh Farmmart produce — 25% off on selected items",
    brand: "Develvyn Farmmart",
    from: "#E65100",
    to: "#FF8F00",
  },
  {
    month: 1,
    code: "LOVE20",
    title: "Valentine's Special",
    desc: "20% off on Scoops & Food Hub — share the love!",
    brand: "Develvyn Scoops & Food Hub",
    from: "#E91E63",
    to: "#AD1457",
  },
  {
    month: 2,
    code: "SUMMER15",
    title: "Summer Prep Sale",
    desc: "Stock up on fresh produce & beverages — 15% off",
    brand: "Develvyn Pure & Raw",
    from: "#0277BD",
    to: "#01579B",
  },
  {
    month: 3,
    code: "UGADI20",
    title: "Ugadi Celebrations",
    desc: "Celebrate the Telugu New Year — 20% off across all brands",
    brand: "All Brands",
    from: "#F57F17",
    to: "#E65100",
  },
  {
    month: 4,
    code: "MANGO25",
    title: "Mango Season Special",
    desc: "25% off on fresh Farmmart produce & seasonal items",
    brand: "Develvyn Farmmart",
    from: "#1B5E20",
    to: "#2E7D32",
  },
  {
    month: 5,
    code: "MONSOON20",
    title: "Monsoon Refreshers",
    desc: "Cool down with Pure & Raw beverages — 20% off",
    brand: "Develvyn Pure & Raw",
    from: "#0277BD",
    to: "#00695C",
  },
  {
    month: 6,
    code: "RAIN15",
    title: "Rainy Day Deals",
    desc: "Warm up with Food Hub specials — 15% off",
    brand: "Develvyn Food Hub",
    from: "#F57F17",
    to: "#E65100",
  },
  {
    month: 7,
    code: "FREEDOM20",
    title: "Independence Day Sale",
    desc: "Celebrating freedom with 20% off across all brands",
    brand: "All Brands",
    from: "#1B5E20",
    to: "#E65100",
  },
  {
    month: 8,
    code: "FESTIVE25",
    title: "Festive Season Kickoff",
    desc: "Ganesh Chaturthi special — 25% off on sweets & food",
    brand: "Develvyn Food Hub & Scoops",
    from: "#F57F17",
    to: "#E91E63",
  },
  {
    month: 9,
    code: "DIWALI25",
    title: "Diwali Dhamaka",
    desc: "Celebrate with 25% off — all brands, all items",
    brand: "All Brands",
    from: "#E65100",
    to: "#F57F17",
  },
  {
    month: 10,
    code: "HARVEST20",
    title: "Post-Harvest Sale",
    desc: "Fresh Farmmart stock — 20% off on all farm produce",
    brand: "Develvyn Farmmart",
    from: "#E65100",
    to: "#1B5E20",
  },
  {
    month: 11,
    code: "YEAR20",
    title: "Year-End Celebrations",
    desc: "End the year sweet with 20% off Scoops & resort",
    brand: "Develvyn Scoops & Jamun Resort",
    from: "#E91E63",
    to: "#00695C",
  },
];

export default function SeasonalBanner({
  className = "",
}: SeasonalBannerProps) {
  const banner = SEASONAL_BANNERS[new Date().getMonth()];
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(banner.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: silently fail
    }
  };

  return (
    <div
      data-ocid="seasonal_banner.card"
      className={`rounded-2xl p-6 text-white shadow-lg ${className}`}
      style={{
        background: `linear-gradient(135deg, ${banner.from}, ${banner.to})`,
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-1">
            {banner.brand}
          </p>
          <h3 className="text-xl font-bold mb-1">{banner.title}</h3>
          <p className="text-white/80 text-sm">{banner.desc}</p>
        </div>
        <div className="shrink-0 text-center">
          <div className="bg-white/20 rounded-xl px-4 py-2 backdrop-blur-sm">
            <p className="text-white/70 text-xs mb-0.5">Use code</p>
            <p className="text-white font-bold text-lg tracking-wider">
              {banner.code}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            data-ocid="seasonal_banner.copy_button"
            className="mt-2 text-white/60 text-xs hover:text-white transition-colors"
          >
            {copied ? "Copied! ✓" : "Copy code"}
          </button>
        </div>
      </div>
    </div>
  );
}
