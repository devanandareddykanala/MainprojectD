import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useEffect, useState } from "react";
import Button from "./Button";

const CONSENT_KEY = "dg-cookie-consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const { actor } = useActor(createActor);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) setVisible(true);
  }, []);

  const handleConsent = async (accepted: boolean) => {
    localStorage.setItem(CONSENT_KEY, accepted ? "accepted" : "rejected");
    setVisible(false);
    if (actor) {
      const sessionId =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now().toString();
      try {
        await actor.logCookieConsent(accepted, sessionId);
      } catch (err) {
        console.warn("[CookieConsent] Failed to log consent:", err);
      }
    }
  };

  if (!visible) return null;

  return (
    <dialog
      open
      className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up m-0 max-w-none border-0 bg-transparent p-0"
      data-ocid="cookie_consent.dialog"
      aria-label="Cookie consent"
    >
      <div className="backdrop-blur-md bg-white/95 border-t border-gray-200 shadow-glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 justify-between">
          <p className="text-sm text-gray-900 flex-1">
            We use cookies to enhance your experience and comply with the
            Digital Personal Data Protection (DPDP) Act 2023. You can accept or
            reject non-essential cookies. See our{" "}
            <a
              href="/legal/privacy"
              className="text-[#2E7D32] underline hover:text-[#1B5E20] transition-colors"
            >
              Privacy Policy
            </a>
            .
          </p>
          <div className="flex gap-2 shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleConsent(false)}
              data-ocid="cookie_consent.reject_button"
            >
              Reject
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleConsent(true)}
              data-ocid="cookie_consent.accept_button"
            >
              Accept
            </Button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
