import { MapPin } from "lucide-react";
const InstagramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6"
    role="img"
    aria-label="Instagram"
  >
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const FacebookIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6"
    role="img"
    aria-label="Facebook"
  >
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

export default function Footer() {
  return (
    <footer
      data-ocid="footer.section"
      className="text-white"
      style={{ backgroundColor: "#1B5E20" }}
    >
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Company */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img
                src="/assets/logo.png"
                alt="Develvyn Group"
                className="w-10 h-10 rounded-lg"
              />
              <div>
                <p className="font-bold text-base">Develvyn Group LLP</p>
                <p className="text-xs opacity-80">
                  Rooted in Nature. Built for You.
                </p>
              </div>
            </div>
            <p className="text-sm opacity-80 mt-2">
              Galiveedu Mandal, Annamayya District, AP 516267
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <p className="font-bold text-sm mb-3">Quick Links</p>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "#about" },
                { label: "Careers", href: "#careers" },
                { label: "All Brands", href: "#brands" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm opacity-80 hover:opacity-100 hover:underline transition-opacity"
                    data-ocid={`footer.link.${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <p className="font-bold text-sm mb-3">Contact</p>
            <div className="space-y-2 text-sm opacity-80">
              <p>
                WhatsApp (Primary):{" "}
                <a
                  href="https://wa.me/918897117395"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-100 hover:underline"
                  data-ocid="footer.whatsapp_primary"
                >
                  +91 88971 17395
                </a>
              </p>
              <p>
                WhatsApp (Backup):{" "}
                <a
                  href="https://wa.me/919849419850"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-100 hover:underline"
                  data-ocid="footer.whatsapp_backup"
                >
                  +91 98494 19850
                </a>
              </p>
              <p>UPI: 8897117395@ybl | 8897117395@kotak811</p>
              <a
                href="https://maps.google.com/?q=14.0230,78.5060"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white flex items-center gap-2 transition-colors"
                data-ocid="footer.get_directions"
              >
                <MapPin className="w-4 h-4" />
                Get Directions (Galiveedu)
              </a>
              <p>
                Email:{" "}
                <a
                  href="mailto:develvyngroup@gmail.com"
                  className="hover:opacity-100 hover:underline"
                >
                  develvyngroup@gmail.com
                </a>
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opacity-80 hover:opacity-100 transition-opacity"
                  data-ocid="footer.instagram"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opacity-80 hover:opacity-100 transition-opacity"
                  data-ocid="footer.facebook"
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Legal links */}
        <div className="border-t border-white/20 mt-8 pt-6 flex flex-wrap justify-center gap-4 text-xs opacity-70">
          <a
            href="/legal/privacy"
            className="hover:opacity-100 hover:underline transition-opacity"
          >
            Privacy Policy
          </a>
          <a
            href="/legal/terms"
            className="hover:opacity-100 hover:underline transition-opacity"
          >
            Terms & Conditions
          </a>
          <a
            href="/legal/refund"
            className="hover:opacity-100 hover:underline transition-opacity"
          >
            Refund Policy
          </a>
          <a
            href="/legal/cookies"
            className="hover:opacity-100 hover:underline transition-opacity"
          >
            Cookie Policy
          </a>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/20 mt-6 pt-4 text-center text-xs opacity-50">
          <p>
            © {new Date().getFullYear()} Develvyn Group LLP. All rights
            reserved. | GST registration in progress. | DPO:{" "}
            <a
              href="mailto:DPO@develvyn.com"
              className="hover:opacity-100 hover:underline transition-opacity"
            >
              DPO@develvyn.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
