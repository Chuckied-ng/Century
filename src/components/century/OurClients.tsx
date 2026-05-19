import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const clients = [
  { name: "NNPC", sub: "National Oil Company" },
  { name: "Shell", sub: "Major Oil Operator" },
  { name: "Chevron", sub: "Major Oil Operator" },
  { name: "TotalEnergies", sub: "Major Oil Operator" },
  { name: "ExxonMobil", sub: "Major Oil Operator" },
  { name: "Eni", sub: "Major Oil Operator" },
  { name: "NLNG", sub: "LNG Producer" },
  { name: "Oriental Energy", sub: "Independent Operator" },
  { name: "Conoil", sub: "Indigenous Operator" },
  { name: "General Hydrocarbons", sub: "Upstream Operator" },
  { name: "Moni Pulo", sub: "Upstream Operator" },
  { name: "WAEP", sub: "West African E&P" },
  { name: "Amni", sub: "Upstream Operator" },
];

export default function OurClients() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="clients" className="bg-white py-20 lg:py-28 border-t border-[#1A2B5F]/8">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.3em] uppercase block mb-4">
            Our Cherished Clients
          </span>
          <h2 className="font-montserrat font-black text-[#1A2B5F] text-3xl lg:text-4xl mb-4">
            Trusted by the world's leading energy operators.
          </h2>
          <p className="font-manrope text-[#2D2D2D]/55 text-base max-w-2xl mx-auto">
            Our proven capabilities have been deployed in support of major clients — principally leading multinationals and Nigerian operators.
          </p>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-[1px] bg-[#1A2B5F]/8 rounded-2xl overflow-hidden border border-[#1A2B5F]/10"
        >
          {clients.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0 }}
              animate={visible ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group bg-white hover:bg-[#F5F8FF] transition-all duration-200 flex flex-col items-center justify-center py-8 px-4 cursor-default"
            >
              <span className="font-montserrat font-black text-[#1A2B5F]/70 group-hover:text-[#1A2B5F] text-sm lg:text-base tracking-wider text-center transition-colors duration-200 uppercase mb-1">
                {client.name}
              </span>
              <span className="font-manrope text-[#2D2D2D]/35 group-hover:text-[#E87722] text-[10px] text-center transition-colors duration-200">
                {client.sub}
              </span>
            </motion.div>
          ))}
          {/* Filler cells to complete last row visually */}
          <div className="bg-white" />
          <div className="bg-white" />
        </div>
      </div>
    </section>
  );
}
