import { usePWA } from "@/hooks/usePWA";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import Button from "./Button";
import DLogo from "./DLogo";

const DISMISSED_KEY = "dg-install-dismissed";
const VISIT_COUNT_KEY = "dg-visit-count";
const SHOW_DELAY_MS = 30_000;

export default function InstallPrompt() {
  const { isInstallable, isInstalled, installApp } = usePWA();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isInstalled) return;
    if (localStorage.getItem(DISMISSED_KEY)) return;

    const visitCount = Number.parseInt(
      localStorage.getItem(VISIT_COUNT_KEY) ?? "0",
      10,
    );

    if (visitCount >= 2 && isInstallable) {
      setVisible(true);
      return;
    }

    const timer = setTimeout(() => {
      if (isInstallable && !localStorage.getItem(DISMISSED_KEY)) {
        setVisible(true);
      }
    }, SHOW_DELAY_MS);

    return () => clearTimeout(timer);
  }, [isInstallable, isInstalled]);

  const handleDismiss = () => {
    localStorage.setItem(DISMISSED_KEY, "1");
    setVisible(false);
  };

  const handleInstall = async () => {
    await installApp();
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-16 left-0 right-0 z-40 px-4 pb-4 animate-slide-up"
      data-ocid="install_prompt.dialog"
    >
      <div className="max-w-sm mx-auto backdrop-blur-md bg-white/95 border border-border rounded-2xl shadow-glass-elevated p-4 flex items-center gap-4">
        <DLogo size={48} className="shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-foreground text-sm leading-tight">
            Install Develvyn Group
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Add to home screen for the best experience
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="primary"
            size="sm"
            onClick={handleInstall}
            data-ocid="install_prompt.install_button"
          >
            Install
          </Button>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss install prompt"
            data-ocid="install_prompt.close_button"
            className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
