import { Menu, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/#", color: "#1B5E20" },
  { label: "Develvyn Scoops", href: "/#/scoops", color: "#E91E63" },
  { label: "Develvyn Jamun Resort", href: "/#/resort", color: "#00695C" },
  { label: "Develvyn Farmmart", href: "/#/farmmart", color: "#E65100" },
  { label: "Develvyn Food Hub", href: "/#/foodhub", color: "#F57F17" },
  { label: "Develvyn Pure & Raw", href: "/#/pureandraw", color: "#0277BD" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activePath, setActivePath] = useState("/");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    const path = href.replace("/#", "") || "/";
    if (path === "/") return activePath === "/";
    return activePath.startsWith(path);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? "shadow-md" : ""
        }`}
        data-ocid="navbar.section"
      >
        <div className="max-w-7xl mx-auto px-4 h-14 lg:h-16 flex items-center justify-between">
          {/* Left: Hamburger + Logo */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="lg:hidden p-2 -ml-2 text-foreground hover:bg-[#F1F8E9] rounded-lg transition-colors"
              onClick={() => setMenuOpen(true)}
              data-ocid="navbar.menu_button"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              className="flex items-center gap-2.5 cursor-pointer"
              onClick={() => {
                window.location.hash = "/";
                setActivePath("/");
              }}
            >
              <img
                src="/assets/logo.png"
                alt="Develvyn Group"
                className="w-9 h-9 rounded-lg"
              />
              <span className="hidden md:block font-bold text-foreground text-sm">
                Develvyn Group LLP
              </span>
            </button>
          </div>

          {/* Center: Brand tabs (desktop) */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  data-ocid={`navbar.tab.${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                  className="relative px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                  style={{ color: link.color }}
                  onClick={() =>
                    setActivePath(link.href.replace("/#", "") || "/")
                  }
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = `${link.color}18`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "";
                  }}
                >
                  {link.label}
                  {active && (
                    <span
                      className="absolute bottom-0 left-2 right-2 h-[2px] rounded-full"
                      style={{ backgroundColor: link.color }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right: Cart + Account */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="relative p-2 rounded-lg hover:bg-[#F1F8E9] transition-colors"
              data-ocid="navbar.cart_button"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5 text-foreground" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#1B5E20] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                0
              </span>
            </button>
            <button
              type="button"
              className="p-2 rounded-lg hover:bg-[#F1F8E9] transition-colors"
              data-ocid="navbar.account_button"
              aria-label="Account"
            >
              <User className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
          menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMenuOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === "Escape") setMenuOpen(false);
        }}
        tabIndex={0}
        role="button"
        aria-label="Close menu"
        data-ocid="navbar.drawer_overlay"
      />

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 left-0 bottom-0 z-50 w-72 bg-white shadow-xl flex flex-col transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        data-ocid="navbar.drawer"
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <span className="font-bold text-foreground">Menu</span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="p-2 rounded-lg hover:bg-[#F1F8E9] transition-colors"
            data-ocid="navbar.drawer_close"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto py-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center px-4 py-3 text-sm font-medium hover:bg-[#F1F8E9] transition-colors"
              style={{ color: link.color }}
              onClick={() => {
                setMenuOpen(false);
                setActivePath(link.href.replace("/#", "") || "/");
              }}
              data-ocid={`navbar.drawer_link.${link.label.toLowerCase().replace(/\s+/g, "_")}`}
            >
              {link.label}
            </a>
          ))}
          <div className="border-t border-border mt-2 pt-2">
            <button
              type="button"
              className="flex items-center w-full px-4 py-3 text-sm font-medium hover:bg-[#F1F8E9] transition-colors"
              style={{ color: "#1B5E20" }}
              onClick={() => {
                window.location.hash = "/about";
                setMenuOpen(false);
                setActivePath("/about");
              }}
              data-ocid="navbar.drawer_link.about"
            >
              About Us
            </button>
            <button
              type="button"
              className="flex items-center w-full px-4 py-3 text-sm font-medium text-foreground hover:bg-[#F1F8E9] transition-colors"
              onClick={() => {
                window.location.hash = "/account";
                setMenuOpen(false);
                setActivePath("/account");
              }}
              data-ocid="navbar.drawer_link.account"
            >
              <User className="w-4 h-4 mr-2" />
              My Account
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
