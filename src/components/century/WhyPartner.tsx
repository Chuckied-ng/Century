import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const cards = [
  {
    heading: "Pioneer of Offshore Energy Infrastructure",
    text: "The first indigenous company to fully own and operate FPSOs in Nigeria — a position built over 22 years and 50+ projects.",
    image: "https://images.unsplash.com/photo-1518946222227-364f22132616?w=600&q=80",
  },
  {
    heading: "Long-Term Asset Ownership",
    text: "We own what we operate. Three fully owned FPSOs — Tamara Tokoni, Tamara Nanaye, and Tamara El-Mina — deployed across active Nigerian oilfields.",
    image: "https://images.unsplash.com/photo-1578323851363-cf6c1a0b81f2?w=600&q=80",
  },
  {
    heading: "Proven Operational Excellence",
    text: "99.98% uptime on FPSO Mystras. 1,000 consecutive LTI-free days on Tamara El-Mina. Our track record is documented and verifiable.",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80",
  },
  {
    heading: "Indigenous Expertise, Global Standards",
    text: "100% indigenous ownership. Triple ISO certified. Trusted by the world's most demanding energy operators for over two decades.",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&q=80",
  },
];

export default function WhyPartner() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="bg-white py-20 lg:py-28 border-t border-[#1A2B5F]/8">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-14">
          <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.3em] uppercase block mb-4">
            Why Partner With Us
          </span>
          <h2 className="font-montserrat font-black text-[#1A2B5F] text-3xl lg:text-4xl">
            Four reasons to choose Century Group
          </h2>
        </div>

        <div className="flex flex-col gap-6" ref={ref}>
          {cards.map((card, i) => (
            <motion.div
              key={card.heading}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group bg-white border border-[#1A2B5F]/10 rounded-xl overflow-hidden flex flex-col md:flex-row hover:shadow-xl hover:border-[#1A2B5F]/20 hover:scale-[1.01] transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="w-full md:w-56 lg:w-72 flex-shrink-0 h-48 md:h-auto overflow-hidden">
                <img
                  src={card.image}
                  alt={card.heading}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              {/* Content */}
              <div className="p-8 flex flex-col justify-center">
                <h3 className="font-montserrat font-bold text-[#1A2B5F] text-lg lg:text-xl mb-3">
                  {card.heading}
                </h3>
                <p className="font-manrope text-[#2D2D2D]/65 text-sm lg:text-base leading-relaxed">
                  {card.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
