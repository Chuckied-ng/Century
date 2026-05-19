import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const vessels = [
  {
    name: "FPSO Tamara Tokoni",
    deployment: "Oyo Field, OML 120",
    achievement: "366 consecutive LTI-free days",
    image: "https://images.unsplash.com/photo-1578323851363-cf6c1a0b81f2?w=800&q=80",
  },
  {
    name: "FPSO Tamara Nanaye",
    deployment: "Active operations",
    achievement: "365 LTI-free days | 11M barrels at Aje Field",
    image: "https://images.unsplash.com/photo-1518946222227-364f22132616?w=800&q=80",
  },
  {
    name: "FPSO Tamara El-Mina",
    deployment: "Offshore Nigeria",
    achievement: "1,000 consecutive LTI-free days",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
  },
];

export default function FpsoFleet() {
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
    <section id="fpso-fleet" className="bg-white py-20 lg:py-28 border-t border-[#1A2B5F]/8">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-14">
          <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.3em] uppercase block mb-4">
            Our FPSO Fleet
          </span>
          <h2 className="font-montserrat font-black text-[#1A2B5F] text-3xl lg:text-4xl">
            Three fully owned FPSOs. One standard of excellence.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" ref={ref}>
          {vessels.map((vessel, i) => (
            <motion.div
              key={vessel.name}
              initial={{ opacity: 0, y: 40 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer hover:scale-[1.02] hover:shadow-2xl transition-all duration-400"
            >
              {/* Background image */}
              <img
                src={vessel.image}
                alt={vessel.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {/* Orange gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#E87722]/80 via-[#1C1C1C]/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-montserrat font-black text-white text-xl mb-2">
                  {vessel.name}
                </h3>
                <p className="font-manrope text-white/80 text-sm mb-1">
                  <span className="text-white/50">Currently deployed: </span>
                  {vessel.deployment}
                </p>
                <p className="font-manrope text-white/90 text-sm font-semibold">
                  ★ {vessel.achievement}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="font-montserrat font-bold text-[#1A2B5F]/70 text-lg lg:text-xl italic">
            "The only indigenous Nigerian company to fully own and operate an FPSO fleet."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
