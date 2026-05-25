import { useEffect, useState } from "react";
import DLogo from "./DLogo";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [logoVisible, setLogoVisible] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  const [taglineVisible, setTaglineVisible] = useState(false);

  useEffect(() => {
    const logoTimer = setTimeout(() => setLogoVisible(true), 100);
    const textTimer = setTimeout(() => setTextVisible(true), 500);
    const taglineTimer = setTimeout(() => setTaglineVisible(true), 900);

    let prog = 0;
    const interval = setInterval(() => {
      prog += 1.5;
      setProgress(Math.min(prog, 100));
      if (prog >= 100) clearInterval(interval);
    }, 37);

    const completeTimer = setTimeout(onComplete, 3200);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(textTimer);
      clearTimeout(taglineTimer);
      clearTimeout(completeTimer);
      clearInterval(interval);
    };
  }, [onComplete]);

  return (
    <div
      data-ocid="splash.screen"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#388E3C] overflow-hidden"
    >
      {/* Skip */}
      <button
        type="button"
        onClick={onComplete}
        data-ocid="splash.skip_button"
        className="absolute top-6 right-6 text-white/60 text-sm font-medium hover:text-white transition-colors px-3 py-1.5 rounded-full hover:bg-white/10"
      >
        Skip
      </button>

      {/* Decorative circles */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute bottom-[-5%] left-[-10%] w-80 h-80 rounded-full bg-white/5 blur-3xl" />

      {/* Logo */}
      <div
        className="mb-8 transition-all duration-700"
        style={{
          opacity: logoVisible ? 1 : 0,
          transform: logoVisible
            ? "scale(1) translateY(0)"
            : "scale(0.6) translateY(20px)",
        }}
      >
        <img
          src="/assets/logo.png"
          alt="Develvyn Group"
          className="w-28 h-28 rounded-3xl shadow-2xl ring-4 ring-white/20"
          style={{ width: 112, height: 112 }}
        />
      </div>

      {/* Brand name */}
      <h1
        className="text-white text-3xl font-bold mb-2 tracking-tight transition-all duration-700"
        style={{
          opacity: textVisible ? 1 : 0,
          transform: textVisible ? "translateY(0)" : "translateY(16px)",
        }}
      >
        Develvyn Group LLP
      </h1>

      {/* Tagline */}
      <p
        className="text-white/75 text-base text-center px-8 max-w-xs leading-relaxed transition-all duration-700"
        style={{
          opacity: taglineVisible ? 1 : 0,
          transform: taglineVisible ? "translateY(0)" : "translateY(16px)",
        }}
      >
        Rooted in Nature. Built for You.
      </p>

      {/* Progress bar */}
      <div className="absolute bottom-10 left-8 right-8">
        <div className="w-full bg-white/20 rounded-full h-1">
          <div
            className="bg-white rounded-full h-1 transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-white/40 text-xs text-center mt-3 font-medium tracking-wider uppercase">
          Loading
        </p>
      </div>
    </div>
  );
}
