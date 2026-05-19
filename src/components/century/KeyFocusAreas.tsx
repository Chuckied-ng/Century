import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Shield, Anchor, Flame, Users, Star, Globe } from "lucide-react";

const focusAreas = [
  {
    icon: Shield,
    heading: "De-risking Investments",
    description: "The Contract Risk Service Model",
  },
  {
    icon: Anchor,
    heading: "FPSO Operations",
    description: "World-class O&M across three fully owned vessels",
  },
  {
    icon: Flame,
    heading: "LNG Distribution",
    description: "Domestic supply through GasPlus & NLNG",
  },
  {
    icon: Users,
    heading: "Local Content",
    description: "100% indigenous, 15,000+ jobs created",
  },
  {
    icon: Star,
    heading: "Safety Excellence",
    description: "Goal Zero across all assets",
  },
  {
    icon: Globe,
    heading: "Pan-African Growth",
    description: "E&P expansion across 5 African markets",
  },
];

export default function KeyFocusAreas() {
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
    <section id="focus-areas" className="bg-[#F8F8F6] py-20 lg:py-28 border-t border-[#1A2B5F]/8">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-14">
          <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.3em] uppercase block mb-4">
            Key Focus Areas
          </span>
          <h2 className="font-montserrat font-black text-[#1A2B5F] text-3xl lg:text-4xl">
            Six pillars of our integrated strategy.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" ref={ref}>
          {focusAreas.map(({ icon: Icon, heading, description }, i) => (
            <motion.div
              key={heading}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-white border border-[#1A2B5F]/8 hover:border-[#1A2B5F]/20 rounded-xl p-8 hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-lg bg-[#E87722]/10 flex items-center justify-center mb-5 group-hover:bg-[#E87722]/20 transition-colors duration-200">
                <Icon size={22} className="text-[#E87722]" strokeWidth={2} />
              </div>
              <h3 className="font-montserrat font-bold text-[#1A2B5F] text-lg mb-2">
                {heading}
              </h3>
              <p className="font-manrope text-[#2D2D2D]/55 text-sm">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
