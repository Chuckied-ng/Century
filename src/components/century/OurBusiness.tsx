import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const subsidiaries = [
  {
    name: "CESL",
    label: "Operations & Maintenance",
    description: "FPSO operations, flow stations, and oil field maintenance across Nigeria",
    tag: "Core Operations",
  },
  {
    name: "CPTL",
    label: "Port & Logistics",
    description: "Port of Kidney Island — Nigeria's premier offshore logistics base",
    tag: "Infrastructure",
  },
  {
    name: "GMRL",
    label: "Workforce Development",
    description: "Manning, training, and crew management for offshore energy professionals",
    tag: "Human Capital",
  },
  {
    name: "CEPL",
    label: "Exploration & Production",
    description: "Atala Field operator and pan-African E&P expansion",
    tag: "Upstream",
  },
  {
    name: "El-Mina",
    label: "Trading & Marketing",
    description: "Petroleum trading, crude oil marketing, and bunkering services",
    tag: "Downstream",
  },
  {
    name: "GasPlus",
    label: "Domestic Gas",
    description: "LNG distribution under a 10-year NLNG partnership agreement",
    tag: "Energy Transition",
  },
  {
    name: "InTech",
    label: "Technology",
    description: "Digital transformation and technology solutions for energy operations",
    tag: "Innovation",
  },
];

export default function OurBusiness() {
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
    <section id="business" className="bg-[#F5F5F5] py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">

        {/* Header row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div>
            <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.3em] uppercase block mb-4">
              Our Business
            </span>
            <h2 className="font-montserrat font-black text-[#1A2B5F] text-3xl lg:text-5xl leading-tight max-w-lg">
              Seven specialist<br />
              <span className="text-[#1A2B5F]/30">subsidiaries.</span>
            </h2>
          </div>
          <p className="font-manrope text-[#2D2D2D]/60 text-sm leading-relaxed max-w-xs lg:text-right">
            One integrated energy infrastructure group spanning operations, logistics, exploration, trading, gas, and technology.
          </p>
        </div>

        {/* Cards grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          ref={ref}
        >
          {subsidiaries.map((sub, i) => (
            <motion.div
              key={sub.name}
              initial={{ opacity: 0 }}
              animate={visible ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group relative bg-white hover:bg-white border border-[#1A2B5F]/8 hover:border-[#E87722]/30 hover:shadow-lg transition-all duration-300 cursor-pointer p-6 flex flex-col justify-between min-h-[220px] rounded-xl"
            >
              {/* Top row: index + tag */}
              <div className="flex items-start justify-between mb-8">
                <span className="font-montserrat font-black text-[#1A2B5F]/10 text-4xl leading-none select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-montserrat text-[#E87722] text-[10px] font-bold tracking-[0.2em] uppercase bg-[#E87722]/10 px-2.5 py-1 rounded-full">
                  {sub.tag}
                </span>
              </div>

              {/* Bottom content */}
              <div>
                <h3 className="font-montserrat font-black text-[#1A2B5F] text-2xl mb-1 group-hover:text-[#E87722] transition-colors duration-300">
                  {sub.name}
                </h3>
                <p className="font-montserrat text-[#1A2B5F]/40 text-[11px] font-semibold uppercase tracking-widest mb-3">
                  {sub.label}
                </p>
                <p className="font-manrope text-[#2D2D2D]/60 text-sm leading-relaxed">
                  {sub.description}
                </p>
              </div>

              {/* Arrow — appears on hover */}
              <div className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#E87722] flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                <ArrowUpRight size={14} className="text-white" />
              </div>

              {/* Orange bottom border on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E87722] rounded-b-xl scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
