import { useState, useEffect } from "react";
import { Menu, X, Flame } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#operations" },
  { label: "QHSE", href: "#operational-integrity" },
  { label: "ESG", href: "#energy-transition" },
  { label: "Careers", href: "#our-people" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#1A2B5F]/95 backdrop-blur-md shadow-xl"
          : "bg-[#1A2B5F]"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="w-8 h-8 flex items-center justify-center">
              <Flame className="w-7 h-7 text-[#E87722]" strokeWidth={2.5} />
            </div>
            <span className="font-montserrat font-bold text-white text-sm lg:text-base tracking-[0.15em] uppercase">
              Century Group
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="font-manrope text-sm text-white/80 hover:text-white transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleNavClick("#contact")}
              className="hidden lg:block bg-[#E87722] hover:bg-[#d06a1a] text-white font-manrope font-semibold text-sm px-5 py-2.5 rounded transition-all duration-200 active:scale-95 hover:shadow-lg hover:shadow-[#E87722]/30"
            >
              Contact Us
            </button>
            <button
              className="lg:hidden text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1A2B5F] border-t border-white/10 px-6 py-4">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="block w-full text-left font-manrope text-white/80 hover:text-white py-3 border-b border-white/10 last:border-0 text-sm"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#contact")}
            className="mt-4 w-full bg-[#E87722] text-white font-manrope font-semibold text-sm px-5 py-3 rounded"
          >
            Contact Us
          </button>
        </div>
      )}
    </nav>
  );
}
