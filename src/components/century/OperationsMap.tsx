import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

interface MapMarker {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  type: "fpso" | "port" | "terminal" | "exploration";
}

const markers: MapMarker[] = [
  { id: "tamara-tokoni", label: "FPSO Tamara Tokoni", sublabel: "OML 120 — Oyo Field", x: 50.5, y: 44.5, type: "fpso" },
  { id: "tamara-elmina", label: "FPSO Tamara El-Mina", sublabel: "Offshore Nigeria", x: 48.8, y: 46.2, type: "fpso" },
  { id: "tamara-nanaye", label: "FPSO Tamara Nanaye", sublabel: "Active deployment", x: 52.0, y: 45.8, type: "fpso" },
  { id: "kidney-island", label: "Port of Kidney Island", sublabel: "Port Harcourt — Shell SPDC", x: 51.2, y: 47.2, type: "port" },
  { id: "atala-field", label: "Atala Field", sublabel: "OML 46 — Bayelsa State", x: 50.0, y: 47.8, type: "fpso" },
  { id: "gasplus", label: "GasPlus Terminal", sublabel: "Lekki Deep Seaport — Lagos", x: 48.0, y: 44.8, type: "terminal" },
  { id: "ghana", label: "Ghana Operations", sublabel: "Exploration phase", x: 45.5, y: 46.5, type: "exploration" },
  { id: "gabon", label: "Gabon Operations", sublabel: "Exploration phase", x: 52.8, y: 51.0, type: "exploration" },
];

const stats = [
  { value: "50+", label: "Delivered Projects" },
  { value: "22+", label: "Years of Experience" },
  { value: "3", label: "Assets in Operation" },
  { value: "1", label: "Asset Available for Redeployment" },
];

const typeColors: Record<MapMarker["type"], string> = {
  fpso: "#60A5FA",
  port: "#34D399",
  terminal: "#A78BFA",
  exploration: "#F59E0B",
};

export default function OperationsMap() {
  const [activeMarker, setActiveMarker] = useState<MapMarker | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section
      id="operations"
      ref={sectionRef}
      className="relative bg-[#070022] py-24 lg:py-32 overflow-hidden"
    >
      {/* Depth overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d0a3a]/60 via-transparent to-[#030015]/80 pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-2"
        >
          <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.35em] uppercase">
            Our Operations
          </span>
        </motion.div>

        {/* Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-6 mb-16 border-b border-white/[0.07] pb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            <h2 className="font-montserrat font-black text-white text-4xl lg:text-5xl xl:text-6xl leading-[1.08] tracking-tight">
              Our FPSO<br />Fleet
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col justify-end"
          >
            <p className="font-manrope text-white/45 text-sm uppercase tracking-widest mb-3">
              Century Group combines deep floating production expertise with a globally positioned FPSO fleet.
            </p>
            <p className="font-manrope text-white/70 text-base lg:text-lg leading-relaxed">
              Century Group delivers innovative floating production solutions backed by over four decades of offshore operational and project expertise. With four FPSOs currently in operation, the company continues to grow its global footprint by providing tailored offshore energy solutions for evolving markets worldwide.
            </p>
          </motion.div>
        </div>

        {/* Main Content Grid: Stats left, Map right */}
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 lg:gap-12 items-start">
          {/* Stats Panel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.08, ease: "easeOut" }}
                className="border-b border-white/[0.07] py-6 first:border-t first:border-white/[0.07]"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-montserrat font-black text-white text-4xl lg:text-5xl tracking-tight">
                    {stat.value}
                  </span>
                  <span className="font-manrope text-white/45 text-sm leading-snug">
                    {stat.label}
                  </span>
                </div>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.72, ease: "easeOut" }}
              className="mt-8"
            >
              <button className="group inline-flex items-center gap-3 bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.12] hover:border-white/25 text-white font-manrope font-semibold text-sm rounded-full px-7 py-3.5 transition-all duration-300">
                Read more
                <span className="w-5 h-5 rounded-full bg-[#E87722]/20 group-hover:bg-[#E87722]/40 flex items-center justify-center transition-all duration-300">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5h6M6 3l2 2-2 2" stroke="#E87722" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </button>
            </motion.div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
            className="relative rounded-2xl overflow-hidden border border-white/[0.07]"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#070022]/20 via-transparent to-[#070022]/60 z-10 pointer-events-none rounded-2xl" />

            <div className="relative w-full" style={{ paddingBottom: "85%" }}>
              <svg
                viewBox="0 0 800 680"
                className="absolute inset-0 w-full h-full"
                style={{ background: "#0a0730" }}
              >
                <rect width="800" height="680" fill="#0a0730" />
                {Array.from({ length: 16 }).map((_, i) => (
                  <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="680" stroke="#ffffff" strokeWidth="0.3" opacity="0.04" />
                ))}
                {Array.from({ length: 14 }).map((_, i) => (
                  <line key={`h${i}`} x1="0" y1={i * 50} x2="800" y2={i * 50} stroke="#ffffff" strokeWidth="0.3" opacity="0.04" />
                ))}

                {/* Africa continent */}
                <path
                  d="M 330 55 L 370 50 L 400 48 L 430 52 L 460 60 L 490 70 L 510 85 L 520 105 L 515 125 L 508 140 L 520 155 L 530 170 L 535 185 L 540 200 L 545 220 L 548 240 L 545 260 L 540 278 L 535 295 L 530 315 L 525 335 L 520 355 L 515 375 L 510 395 L 500 415 L 490 435 L 478 455 L 462 472 L 448 488 L 432 500 L 415 508 L 400 512 L 385 508 L 370 500 L 355 488 L 340 472 L 328 455 L 318 435 L 310 412 L 305 390 L 300 368 L 295 345 L 288 322 L 280 300 L 272 278 L 262 256 L 252 236 L 245 215 L 242 192 L 242 170 L 248 148 L 258 128 L 268 110 L 278 95 L 290 80 L 305 66 Z"
                  fill="#1a1650"
                  stroke="#2a2270"
                  strokeWidth="1.5"
                />
                {/* Madagascar */}
                <path d="M 575 350 L 585 340 L 592 355 L 595 375 L 590 395 L 580 408 L 572 395 L 568 375 L 570 358 Z" fill="#1a1650" stroke="#2a2270" strokeWidth="1" />

                {/* Faint internal borders */}
                <path d="M 290 180 L 295 220 L 300 260 L 305 295" stroke="#3030a0" strokeWidth="0.8" fill="none" opacity="0.25" />
                <path d="M 320 160 L 318 200 L 315 240 L 312 280" stroke="#3030a0" strokeWidth="0.8" fill="none" opacity="0.25" />
                <path d="M 355 145 L 352 185 L 350 225 L 348 265 L 346 305" stroke="#3030a0" strokeWidth="0.8" fill="none" opacity="0.25" />
                <path d="M 390 140 L 390 180 L 390 220 L 390 260 L 390 300" stroke="#3030a0" strokeWidth="0.8" fill="none" opacity="0.2" />
                <path d="M 248 215 L 360 215 L 480 220" stroke="#3030a0" strokeWidth="0.8" fill="none" opacity="0.2" />
                <path d="M 252 255 L 360 255 L 475 258" stroke="#3030a0" strokeWidth="0.8" fill="none" opacity="0.2" />
                <path d="M 260 295 L 368 295 L 475 298" stroke="#3030a0" strokeWidth="0.8" fill="none" opacity="0.2" />
                <path d="M 272 335 L 380 335 L 450 335" stroke="#3030a0" strokeWidth="0.8" fill="none" opacity="0.2" />

                {/* Ocean labels */}
                <text x="195" y="300" fill="#4040a0" fontSize="11" fontFamily="sans-serif" opacity="0.5" textAnchor="middle">Atlantic</text>
                <text x="195" y="315" fill="#4040a0" fontSize="11" fontFamily="sans-serif" opacity="0.5" textAnchor="middle">Ocean</text>
                <text x="610" y="300" fill="#4040a0" fontSize="11" fontFamily="sans-serif" opacity="0.5" textAnchor="middle">Indian</text>
                <text x="610" y="315" fill="#4040a0" fontSize="11" fontFamily="sans-serif" opacity="0.5" textAnchor="middle">Ocean</text>
                <text x="395" y="640" fill="#4040a0" fontSize="11" fontFamily="sans-serif" opacity="0.5" textAnchor="middle">Southern Ocean</text>
                <text x="395" y="300" fill="#ffffff" fontSize="13" fontFamily="sans-serif" opacity="0.1" textAnchor="middle" fontWeight="bold" letterSpacing="4">AFRICA</text>

                {/* Nigeria highlight */}
                <path d="M 382 270 L 395 265 L 410 265 L 422 268 L 432 275 L 438 285 L 436 296 L 428 306 L 415 312 L 400 315 L 386 312 L 375 305 L 370 295 L 372 283 Z" fill="#1f1b6e" stroke="#3535b8" strokeWidth="1" opacity="0.8" />
                <text x="402" y="293" fill="#6060cc" fontSize="7" fontFamily="sans-serif" opacity="0.7" textAnchor="middle" fontWeight="bold" letterSpacing="1">NIGERIA</text>

                {/* Connection lines */}
                {markers.map((m) => {
                  const mx = (m.x / 100) * 800;
                  const my = (m.y / 100) * 680;
                  return (
                    <line key={`conn-${m.id}`} x1={402} y1={290} x2={mx} y2={my}
                      stroke={typeColors[m.type]} strokeWidth="0.6" strokeDasharray="3,4" opacity="0.2" />
                  );
                })}
              </svg>

              {/* Interactive Markers */}
              {markers.map((marker, i) => (
                <MapMarkerDot
                  key={marker.id}
                  marker={marker}
                  isActive={activeMarker?.id === marker.id}
                  color={typeColors[marker.type]}
                  delay={0.5 + i * 0.06}
                  isInView={isInView}
                  onClick={() => setActiveMarker(activeMarker?.id === marker.id ? null : marker)}
                />
              ))}

              {/* Tooltip */}
              <AnimatePresence>
                {activeMarker && (
                  <motion.div
                    key={activeMarker.id}
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute z-30 pointer-events-none"
                    style={{
                      left: `${Math.min(Math.max(activeMarker.x, 20), 78)}%`,
                      top: `${activeMarker.y - 3}%`,
                      transform: "translate(-50%, -100%)",
                    }}
                  >
                    <div className="bg-[#0d0a3a]/95 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-3 shadow-2xl min-w-[180px]">
                      <div className="w-2 h-2 rounded-full mb-2" style={{ background: typeColors[activeMarker.type] }} />
                      <p className="font-manrope font-semibold text-white text-sm leading-snug">{activeMarker.label}</p>
                      <p className="font-manrope text-white/45 text-xs mt-0.5">{activeMarker.sublabel}</p>
                    </div>
                    <div
                      className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-full w-2.5 h-2.5 rotate-45 border-r border-b border-white/10"
                      style={{ background: "#0d0a3a" }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Legend */}
              <div className="absolute bottom-4 left-4 z-20 flex flex-col gap-1.5">
                {(["fpso", "port", "terminal", "exploration"] as const).map((type) => (
                  <div key={type} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: typeColors[type] }} />
                    <span className="font-manrope text-white/40 text-[10px] uppercase tracking-wider">
                      {type === "fpso" ? "FPSO" : type.charAt(0).toUpperCase() + type.slice(1)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MapMarkerDot({
  marker,
  isActive,
  color,
  delay,
  isInView,
  onClick,
}: {
  marker: MapMarker;
  isActive: boolean;
  color: string;
  delay: number;
  isInView: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay, ease: "backOut" }}
      className="absolute cursor-pointer z-20"
      style={{ left: `${marker.x}%`, top: `${marker.y}%`, transform: "translate(-50%, -50%)" }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Outer pulse ring */}
      <motion.div
        className="absolute rounded-full"
        style={{ background: `${color}22`, width: 28, height: 28, top: "50%", left: "50%", translate: "-50% -50%" }}
        animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: delay * 0.3 }}
      />
      {/* Middle ring */}
      <motion.div
        className="absolute rounded-full"
        style={{ background: `${color}18`, width: 16, height: 16, top: "50%", left: "50%", translate: "-50% -50%" }}
        animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0.2, 0.8] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: delay * 0.3 + 0.3 }}
      />
      {/* Core dot */}
      <motion.div
        className="relative rounded-full border border-white/20"
        style={{ background: isActive ? "#fff" : color, width: 10, height: 10, boxShadow: `0 0 8px ${color}88` }}
        animate={{ scale: hovered || isActive ? 1.5 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </motion.div>
  );
}
