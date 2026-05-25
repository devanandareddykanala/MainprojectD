import { Grid2x2, House, Menu, ShoppingCart, User } from "lucide-react";
import { useEffect, useState } from "react";

const tabs = [
  { label: "Home", icon: House, href: "/", ocid: "bottomtabs.home" },
  {
    label: "Brands",
    icon: Grid2x2,
    href: "/#brands",
    ocid: "bottomtabs.brands",
  },
  {
    label: "Cart",
    icon: ShoppingCart,
    href: "/#cart",
    ocid: "bottomtabs.cart",
  },
  {
    label: "Account",
    icon: User,
    href: "/account",
    ocid: "bottomtabs.account",
  },
  { label: "Menu", icon: Menu, href: "/#menu", ocid: "bottomtabs.menu" },
];

export default function MobileBottomTabs({
  cartCount = 0,
}: { cartCount?: number }) {
  const [activePath, setActivePath] = useState("/");

  useEffect(() => {
    const updatePath = () => {
      const hash = window.location.hash.replace("#", "") || "/";
      setActivePath(hash);
    };
    updatePath();
    window.addEventListener("hashchange", updatePath);
    return () => window.removeEventListener("hashchange", updatePath);
  }, []);

  const isActive = (href: string) => {
    const path = href.replace("/#", "").replace("#", "") || "/";
    if (path === "/") return activePath === "/";
    return activePath.startsWith(path);
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-border shadow-lg"
      data-ocid="bottomtabs.nav"
    >
      <div className="flex items-stretch h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = isActive(tab.href);
          return (
            <a
              key={tab.label}
              href={tab.href}
              data-ocid={tab.ocid}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 relative transition-colors"
              style={{ color: active ? "#1B5E20" : "#6b7280" }}
              onClick={() =>
                setActivePath(
                  tab.href.replace("/#", "").replace("#", "") || "/",
                )
              }
            >
              <div className="relative">
                <Icon className="w-5 h-5" strokeWidth={active ? 2.5 : 1.8} />
                {tab.label === "Cart" && cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cartCount > 9 ? "9+" : cartCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium leading-none">
                {tab.label}
              </span>
              {active && (
                <span
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-[3px] rounded-b-full"
                  style={{ backgroundColor: "#1B5E20" }}
                />
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
