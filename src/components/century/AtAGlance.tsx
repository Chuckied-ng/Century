import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { value: "$10B+", label: "Collective value of ~50 energy projects since 2002" },
  { value: "22 Years", label: "Of uninterrupted operational excellence since 2002" },
  { value: "98.7%", label: "Average operational uptime across FPSO fleet" },
  { value: "9th", label: "Largest FPSO operator in the world by fleet size" },
];

export default function AtAGlance() {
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
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="at-a-glance" className="bg-white py-20 lg:py-28 border-t border-[#1A2B5F]/8">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center" ref={ref}>
          {/* Left — Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 divide-y divide-[#1A2B5F]/10">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.value}
                initial={{ opacity: 0, y: 30 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="py-8 pr-8"
              >
                <div
                  className="font-montserrat font-black text-[#1A2B5F] mb-2"
                  style={{ fontSize: "clamp(36px, 4vw, 56px)" }}
                >
                  {stat.value}
                </div>
                <p className="font-manrope text-[#2D2D2D]/60 text-sm leading-relaxed">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Right — Content + Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col gap-6"
          >
            <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.3em] uppercase">
              Century Group
            </span>
            <h2 className="font-montserrat font-black text-[#1A2B5F] text-3xl lg:text-4xl leading-tight">
              West Africa's Foremost Indigenous Energy Infrastructure Company
            </h2>
            <p className="font-manrope text-[#2D2D2D]/70 text-base lg:text-lg leading-relaxed">
              Century Group is West Africa's foremost indigenous energy infrastructure and investment de-risking company. We are the first domestic company to fully own, manage, and operate FPSOs in Nigeria — serving Shell, Chevron, ExxonMobil, TotalEnergies, and NNPC across 50+ projects valued at over $10 billion.
            </p>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex items-center gap-2 text-[#E87722] font-manrope font-semibold text-sm hover:gap-3 transition-all duration-200"
            >
              Read more about Century Group
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
            </a>

            {/* Image */}
            <div className="relative mt-4 rounded-lg overflow-hidden aspect-video shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1518946222227-364f22132616?w=800&q=80"
                alt="FPSO aerial view"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A2B5F]/40 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
