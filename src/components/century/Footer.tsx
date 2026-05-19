import { Flame, Instagram, Facebook, Linkedin, Youtube } from "lucide-react";

const quickLinks = [
  "About Us", "Our Business", "FPSO Fleet", "Operations",
  "QHSE", "ESG", "Careers", "Contact",
];

export default function Footer() {
  return (
    <footer className="bg-[#1A2B5F] pt-16 pb-0">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Four columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-white/10">
          {/* Col 1 — Logo & Tagline */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <Flame className="w-6 h-6 text-[#E87722]" />
              <span className="font-montserrat font-bold text-white text-sm tracking-[0.15em] uppercase">
                Century Group
              </span>
            </div>
            <p className="font-manrope text-white font-semibold text-sm mb-3 leading-relaxed">
              Creating Value. Solving Problems. Enabling People.
            </p>
            <p className="font-manrope text-white/50 text-sm leading-relaxed">
              West Africa's foremost indigenous energy infrastructure company.
            </p>
          </div>

          {/* Col 2 — Lagos HQ */}
          <div>
            <h4 className="font-montserrat font-bold text-white text-sm tracking-wide mb-5 uppercase">
              Lagos HQ
            </h4>
            <address className="font-manrope text-white/55 text-sm leading-relaxed not-italic">
              Ibukun House, Block 105<br />
              No. 8 Baderinwa Alabi Street<br />
              Lekki Phase 1, Lagos.<br />
              <a href="tel:+23417009823" className="text-white/70 hover:text-white mt-2 block transition-colors">
                Tel: +234 1 7009823–25
              </a>
            </address>
          </div>

          {/* Col 3 — Port Harcourt */}
          <div>
            <h4 className="font-montserrat font-bold text-white text-sm tracking-wide mb-5 uppercase">
              Port Harcourt
            </h4>
            <address className="font-manrope text-white/55 text-sm leading-relaxed not-italic">
              96A Elelenwo Close<br />
              Off Elelenwo Street<br />
              GRA Phase II, Port Harcourt.<br />
              <a href="tel:+23484465116" className="text-white/70 hover:text-white mt-2 block transition-colors">
                Tel: +234 84 465116–8
              </a>
            </address>
          </div>

          {/* Col 4 — Social + Quick Links */}
          <div>
            <h4 className="font-montserrat font-bold text-white text-sm tracking-wide mb-5 uppercase">
              Connect
            </h4>
            <div className="flex gap-4 mb-7">
              {[Instagram, Facebook, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-[#E87722] hover:bg-[#E87722]/10 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              {quickLinks.slice(0, 4).map((link) => (
                <a
                  key={link}
                  href="#"
                  className="font-manrope text-white/50 hover:text-white text-sm transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-6">
          {/* ISO Badges */}
          <div className="flex items-center gap-4">
            {["ISO 9001", "ISO 14001", "ISO 45001"].map((cert) => (
              <div
                key={cert}
                className="bg-white/8 border border-white/15 rounded px-3 py-1.5"
              >
                <span className="font-montserrat text-white/60 text-[10px] font-bold tracking-wider">
                  {cert}
                </span>
              </div>
            ))}
          </div>
          <p className="font-manrope text-white/35 text-xs">
            © 2026 Century Group. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
