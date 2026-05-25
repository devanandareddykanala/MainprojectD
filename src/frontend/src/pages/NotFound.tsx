import DLogo from "@/components/DLogo";
import { useEffect, useState } from "react";

export default function NotFound() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 text-center"
      style={{
        background: "linear-gradient(135deg, #2E7D32 0%, #1B5E20 100%)",
      }}
      data-ocid="notfound.page"
    >
      <div
        className={`transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <DLogo size={80} inverted className="drop-shadow-lg" />

          {/* 404 number */}
          <div
            className="text-white/30 font-black select-none"
            style={{ fontSize: "clamp(80px, 20vw, 160px)", lineHeight: 1 }}
          >
            404
          </div>

          {/* Heading */}
          <h1 className="text-white text-2xl sm:text-3xl font-bold -mt-4">
            Page not found
          </h1>

          {/* Subtext */}
          <p className="text-white/70 text-base max-w-xs">
            The page you're looking for doesn't exist or has been moved.
          </p>

          {/* CTA */}
          <a
            href="/"
            data-ocid="notfound.back_button"
            className="mt-2 inline-block px-8 py-3 rounded-full border-2 border-white/70 text-white font-semibold text-base hover:bg-white/10 active:bg-white/20 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
