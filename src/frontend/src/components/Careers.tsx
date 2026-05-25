import { MessageCircle } from "lucide-react";

export default function Careers() {
  return (
    <section
      id="careers"
      data-ocid="careers.section"
      className="py-16 bg-[#FDFAF4] scroll-mt-14 lg:scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-[#1B5E20] mb-4">
              Join the Develvyn Family
            </h2>
            <p className="text-[#555] leading-relaxed mb-5">
              We're always looking for passionate people who share our love for
              nature, food, and community. Whether you're interested in farming,
              hospitality, retail, or technology — there's a place for you here.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Farm & Agriculture Roles",
                "Resort & Hospitality Staff",
                "Retail & Delivery Partners",
                "Technology & Admin Support",
              ].map((role) => (
                <li
                  key={role}
                  className="flex items-center gap-3 text-[#444] text-sm"
                >
                  <span className="w-5 h-5 rounded-full bg-[#E8F5E9] border border-[#C8E6C9] flex items-center justify-center text-[#1B5E20] text-xs font-bold flex-shrink-0">
                    ✓
                  </span>
                  {role}
                </li>
              ))}
            </ul>
            <a
              href="https://wa.me/918897117395?text=Hi%2C%20I%27m%20interested%20in%20joining%20the%20Develvyn%20team.%20Please%20share%20details%20about%20open%20positions."
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="careers.whatsapp_button"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white font-semibold px-8 py-3 rounded-full hover:bg-[#1DA851] transition-colors shadow-md"
            >
              <MessageCircle className="w-5 h-5" />
              Apply Now via WhatsApp
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80"
              alt="Team at Develvyn"
              className="w-full h-72 lg:h-80 object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
