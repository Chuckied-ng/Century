import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

export default function CtaBanner() {
  return (
    <section id="contact" className="relative bg-[#E87722] py-20 lg:py-28 overflow-hidden">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.04] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')]" />
      {/* Large decorative circles */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5" />
      <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-white/5" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <span className="font-montserrat text-white/60 text-[11px] font-bold tracking-[0.3em] uppercase block mb-5">
            Partner With Us
          </span>
          <h2
            className="font-montserrat font-black text-white mb-6 leading-tight"
            style={{ fontSize: "clamp(32px, 4.5vw, 60px)" }}
          >
            Ready to Partner With<br className="hidden md:block" /> West Africa's Pioneer?
          </h2>
          <p className="font-manrope text-white/80 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
            Whether you are an investor, operator, partner, or potential employee — Century Group is ready to engage.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group inline-flex items-center justify-center gap-2 bg-white text-[#E87722] font-manrope font-bold px-10 py-4 rounded hover:bg-[#1A2B5F] hover:text-white transition-all duration-300 active:scale-[0.98] hover:shadow-2xl text-base">
              <Phone size={16} />
              Contact Us
            </button>
            <button className="group inline-flex items-center justify-center gap-2 border-2 border-white text-white font-manrope font-bold px-10 py-4 rounded hover:bg-white hover:text-[#E87722] transition-all duration-300 active:scale-[0.98] text-base">
              View Our Services
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
