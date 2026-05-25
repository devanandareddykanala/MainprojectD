import { Clock, MapPin } from "lucide-react";

export default function AboutUs() {
  return (
    <section
      id="about"
      data-ocid="about.section"
      className="py-16 bg-[#F1F8E9] scroll-mt-14 lg:scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80"
              alt="Develvyn family farm estate in Galiveedu"
              className="w-full h-80 lg:h-96 object-cover"
              loading="lazy"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
              <p className="text-white font-semibold text-sm">
                Develvyn Group LLP
              </p>
              <p className="text-white/80 text-xs">
                Galiveedu Mandal, Annamayya District, AP
              </p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-[#1B5E20] mb-2">
              Our Story
            </h2>
            <p className="text-lg text-[#555] mb-5 font-medium">
              A Family's Dream, Grown from the Soil of Galiveedu
            </p>
            <p className="text-[#444] leading-relaxed mb-4">
              Develvyn Group LLP is a family-owned, multi-venture business
              nestled in Galiveedu Mandal, Annamayya District, Andhra Pradesh —
              beside the Galiveedu-to-Rayachoti highway.
            </p>
            <p className="text-[#444] leading-relaxed mb-6">
              Founded on the belief that nature's finest deserves a premium
              platform, we bring together six unique brands under one roof —
              from farm-fresh produce and artisan ice cream to agro-tourism
              experiences and natural beverages.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <div className="bg-white rounded-xl p-4 flex items-start gap-3 shadow-sm border border-[#C8E6C9]">
                <MapPin className="w-5 h-5 text-[#1B5E20] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[#444]">
                  Galiveedu Mandal, Annamayya District, AP 516267
                </span>
              </div>
              <div className="bg-white rounded-xl p-4 flex items-start gap-3 shadow-sm border border-[#C8E6C9]">
                <Clock className="w-5 h-5 text-[#1B5E20] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[#444]">
                  Open daily: 8 AM – 8 PM
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://maps.google.com/?q=14.0230,78.5060"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="about.directions_button"
                className="inline-flex items-center gap-2 bg-[#1B5E20] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#2E7D32] transition-colors"
              >
                <MapPin className="w-4 h-4" />
                Get Directions
              </a>
              <a
                href="https://wa.me/918897117395"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="about.whatsapp_button"
                className="inline-flex items-center gap-2 border-2 border-[#1B5E20] text-[#1B5E20] font-semibold px-6 py-3 rounded-full hover:bg-[#F1F8E9] transition-colors"
              >
                +91 88971 17395
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
