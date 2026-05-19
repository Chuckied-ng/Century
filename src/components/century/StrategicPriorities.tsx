import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const priorities = [
  {
    heading: "Offshore Infrastructure Leadership",
    text: "Maintaining and growing our position as West Africa's largest indigenous FPSO owner-operator.",
    image: "https://images.unsplash.com/photo-1518946222227-364f22132616?w=800&q=80",
  },
  {
    heading: "LNG & Energy Transition",
    text: "Executing the GasPlus domestic LNG distribution programme and contributing to Nigeria's clean energy transition.",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
  },
  {
    heading: "Pan-African E&P Expansion",
    text: "Pursuing E&P opportunities across Ghana, Uganda, Gabon, Sierra Leone, and Liberia through Century Exploration & Production.",
    image: "https://images.unsplash.com/photo-1581093196277-9f608bb3b511?w=800&q=80",
  },
];

export default function StrategicPriorities() {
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
    <section id="strategic-priorities" className="bg-white py-20 lg:py-28 border-t border-[#1A2B5F]/8">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-14 gap-4">
          <div>
            <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.3em] uppercase block mb-4">
              Strategic Priorities
            </span>
            <h2 className="font-montserrat font-black text-[#1A2B5F] text-3xl lg:text-4xl">
              Focused on three transformative agendas.
            </h2>
          </div>
          <p className="font-manrope text-[#2D2D2D]/50 text-sm max-w-xs lg:text-right leading-relaxed">
            Our strategic roadmap through 2030 — building on 22 years of pioneering infrastructure leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" ref={ref}>
          {priorities.map((card, i) => (
            <motion.div
              key={card.heading}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group bg-white border border-[#1A2B5F]/10 rounded-2xl overflow-hidden cursor-pointer hover:scale-[1.02] hover:shadow-xl hover:border-[#1A2B5F]/20 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                <img
                  src={card.image}
                  alt={card.heading}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A2B5F]/20 to-transparent" />
                <span className="absolute top-4 left-4 font-montserrat text-white text-[10px] font-bold tracking-[0.2em] uppercase bg-[#E87722] px-2.5 py-1 rounded-full">
                  0{i + 1}
                </span>
              </div>
              {/* Content */}
              <div className="p-7">
                <h3 className="font-montserrat font-black text-[#1A2B5F] text-lg mb-3 group-hover:text-[#E87722] transition-colors duration-300">
                  {card.heading}
                </h3>
                <p className="font-manrope text-[#2D2D2D]/60 text-sm leading-relaxed">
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
