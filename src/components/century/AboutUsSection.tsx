import { useEffect, useRef, useState, ReactNode } from "react";
import { motion } from "framer-motion";

const subSections = [
  "At a Glance",
  "Our History",
  "About FPSOs",
  "Energy Transition",
  "Operational Integrity",
  "Our People",
];

const timelineEvents = [
  { year: "2002", event: "Century Group is founded with a singular conviction — that Nigeria has the talent, the appetite, and the ingenuity to build and operate world-class energy infrastructure from within." },
  { year: "2008", event: "Century Exploration & Production Limited (CEPL) established. Operations & Maintenance of the Armada Perkasa FPSO begins under contract to NNPC." },
  { year: "2010", event: "MOPU and FSO operations begin at the Ebok Field in partnership with Oriental Energy Resources — a relationship that continues to this day." },
  { year: "2011", event: "Century Group assumes O&M responsibility for the FPSO Mystras under contract to NNPC — and begins one of the most documented operational turnarounds in Nigerian offshore history." },
  { year: "2015", event: "Century Ports & Terminal Limited awarded the License to Operate the Port of Kidney Island on behalf of Shell (SPDC). FPSO Tamara Nanaye deployed to the Aje Field, OML 113." },
  { year: "2017", event: "FPSO Mystras achieves 1,000 consecutive LTI-free days — a landmark safety milestone. Cumulative production exceeds 76 million barrels." },
  { year: "2018", event: "Triple ISO certification achieved — ISO 9001:2015, ISO 14001:2015, and ISO 45001:2018. Century Group's operational standards independently validated at the highest international level." },
  { year: "2020", event: "Century Group coordinates hydrocarbon recovery at the Oyo Field, OML 120 — successfully reinstalling subsea umbilicals and mooring lines to restore production." },
  { year: "2022", event: "FSO ELI Akaso mooring installation completed at OML 18. Full 14-line mooring programme executed and vessel brought to full cargo-ready status." },
  { year: "2024", event: "GasPlus Synergy Limited signs a landmark 10-year Sales & Purchase Agreement with NLNG — committing to distribute up to 1 million MTPA of LNG to Nigeria's domestic market." },
  { year: "2026", event: "FPSO Tamara El-Mina achieves 1,000 consecutive LTI-free days. Century Group continues to operate, grow, and pioneer." },
];

function SubSectionWrapper({ children, id }: { children: ReactNode; id: string }) {
  return (
    <div
      id={id}
      className="min-h-0 py-10 flex flex-col justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function AboutUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dotPercent, setDotPercent] = useState(0);
  const [timelineProgress, setTimelineProgress] = useState(0);

  // Track which sub-section is active via IntersectionObserver
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    subSections.forEach((_, i) => {
      const el = document.getElementById(`about-sub-${i}`);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveIndex(i);
        },
        { threshold: 0.35, rootMargin: "-5% 0px -45% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Track scroll for dot position along the section
  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const totalScrollable = section.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      const pct = Math.min(1, Math.max(0, scrolled / totalScrollable));
      setDotPercent(pct * 100);

      // Timeline progress: tied to the "Our History" sub-section
      const timeline = timelineRef.current;
      if (timeline) {
        const tlRect = timeline.getBoundingClientRect();
        // Start filling when the top of the timeline enters viewport at 80%
        // Complete when the bottom exits at 20%
        const startTrigger = window.innerHeight * 0.8;
        const endTrigger = window.innerHeight * 0.2;
        const scrolledIn = startTrigger - tlRect.top;
        const progress = Math.min(1, Math.max(0, scrolledIn / (tlRect.height + (startTrigger - endTrigger))));
        setTimelineProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSub = (i: number) => {
    const el = document.getElementById(`about-sub-${i}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="about" ref={sectionRef} className="relative bg-white">
      {/* Outer wrapper — full width, flex row */}
      <div className="flex">
        {/* ── LEFT PANEL — Sticky ── */}
        <div
          className="hidden lg:block flex-shrink-0"
          style={{ width: "40%", position: "sticky", top: 0, height: "100vh", alignSelf: "flex-start" }}
        >
          <div className="h-full flex flex-col justify-between bg-white border-r border-gray-200 px-10 xl:px-14 py-14">
            {/* Top content */}
            <div>
              <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.3em] uppercase block mb-5">
                About Century Group
              </span>
              <h2 className="font-montserrat font-black text-[#1A2B5F] text-3xl xl:text-4xl leading-tight mb-5">
                22 Years of Pioneering Energy Infrastructure
              </h2>
              <p className="font-manrope text-[#2D2D2D]/70 text-sm leading-relaxed">
                From a bold conviction in 2002 to West Africa's foremost indigenous energy infrastructure company — this is our story.
              </p>
            </div>

            {/* Progress Indicator */}
            <div className="flex gap-6 items-start">
              {/* Vertical line + dot */}
              <div className="relative flex-shrink-0" style={{ width: 20, height: 390 }}>
                {/* Track */}
                <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#1A2B5F]/15 rounded-full" />
                {/* Filled progress */}
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#E87722] rounded-full transition-all duration-200"
                  style={{ height: `${dotPercent}%` }}
                />
                {/* Travelling dot */}
                <div
                  className="absolute left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#E87722] border-2 border-white shadow-lg shadow-[#E87722]/50 transition-all duration-200"
                  style={{ top: `calc(${dotPercent}% - 7px)` }}
                />
              </div>

              {/* Section labels */}
              <div className="flex flex-col" style={{ height: 390, justifyContent: "space-between" }}>
                {subSections.map((label, i) => (
                  <button
                    key={label}
                    onClick={() => scrollToSub(i)}
                    className={`font-manrope text-base text-left transition-all duration-200 leading-none ${
                      i === activeIndex
                        ? "text-[#1A2B5F] font-semibold"
                        : "text-[#2D2D2D]/30 hover:text-[#2D2D2D]/60"
                    }`}
                  >
                    {i === activeIndex && (
                      <span className="text-[#E87722] mr-2">▸</span>
                    )}
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Nav dots */}
            <div className="flex gap-2.5 items-center">
              {subSections.map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollToSub(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "w-7 h-2 bg-[#E87722]"
                      : "w-2 h-2 bg-[#1A2B5F]/20 hover:bg-[#1A2B5F]/45"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT PANEL — Scrollable ── */}
        <div ref={rightRef} className="flex-1 min-w-0 px-6 lg:px-14 xl:px-16 max-w-[60%]">
          {/* Sub-Section 0: At a Glance */}
          <SubSectionWrapper id="about-sub-0">
            <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.3em] uppercase block mb-3">
              At a Glance
            </span>
            <p className="font-manrope text-[#2D2D2D]/75 text-base leading-relaxed mb-4">
              Century Group is West Africa's foremost indigenous energy infrastructure and investment de-risking company. Operational since 2002, we were the first domestic company to fully own, manage, and operate FPSOs in Nigeria — and today rank among the top 10 FPSO operators in the world by fleet size.
            </p>
            <p className="font-manrope text-[#2D2D2D]/65 text-base leading-relaxed mb-6">
              We do not simply manage energy assets. We own them, operate them, and de-risk the investments behind them — through our landmark <span className="text-[#1A2B5F] font-semibold">Contract Risk Service Model</span>, a proprietary financing mechanism that has redefined how energy infrastructure projects are developed across the region.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {[
                { value: "2002", label: "Founded" },
                { value: "~50", label: "Projects Participated" },
                { value: "$10B+", label: "Collective Project Value" },
                { value: "$1B+", label: "Assets Under Management" },
                { value: "~200,000 bopd", label: "Daily Production Contribution" },
                { value: "15,000+", label: "Jobs Created Since 2002" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-xl p-5 shadow-sm border border-[#1A2B5F]/5">
                  <div className="font-montserrat font-black text-[#1A2B5F] text-2xl lg:text-3xl mb-1">
                    {stat.value}
                  </div>
                  <p className="font-manrope text-[#2D2D2D]/55 text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </SubSectionWrapper>

          {/* Sub-Section 1: Our History */}
          <SubSectionWrapper id="about-sub-1">
            <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.3em] uppercase block mb-3">
              Our History
            </span>
            <h3 className="font-montserrat font-black text-[#1A2B5F] text-2xl lg:text-3xl mb-2">
              Two decades of milestones.
            </h3>
            <p className="font-manrope text-[#2D2D2D]/60 text-sm leading-relaxed mb-8">
              From a bold conviction in Lagos in 2002 to a position among the world's top 10 FPSO operators — the defining moments that built Century Group.
            </p>

            {/* Vertical timeline */}
            <div className="relative" ref={timelineRef}>
              {/* Faint background track line */}
              <div className="absolute left-[52px] top-0 bottom-0 w-[1px] bg-[#1A2B5F]/12 rounded-full" />

              {/* Travelling orange year badge — rides the track */}
              {timelineProgress > 0 && (
                <div
                  className="absolute z-20 pointer-events-none flex items-center gap-2"
                  style={{
                    top: `calc(${Math.min(timelineProgress, 0.995) * 100}% - 16px)`,
                    left: "30px",
                    transition: "top 0.15s ease-out",
                  }}
                >
                  {/* Connector tick to the line */}
                  <div className="w-[22px] h-[1px] bg-[#E87722]" />
                  {/* Year pill */}
                  <div className="bg-[#E87722] text-white font-montserrat font-black text-xs px-2.5 py-1 rounded-full shadow-[0_0_10px_3px_rgba(232,119,34,0.3)] whitespace-nowrap">
                    {(() => {
                      // Interpolate which year we're currently at
                      const idx = Math.min(
                        Math.floor(timelineProgress * (timelineEvents.length - 1) + 0.5),
                        timelineEvents.length - 1
                      );
                      return timelineEvents[idx].year;
                    })()}
                  </div>
                </div>
              )}

              <div className="space-y-0">
                {timelineEvents.map((event, index) => {
                  const nodeProgress = index / (timelineEvents.length - 1);
                  const isActive = timelineProgress >= nodeProgress - 0.02;
                  return (
                    <div key={event.year} className="relative flex items-start gap-5 group">
                      {/* Year column */}
                      <div className="flex-shrink-0 w-[72px] pt-[2px] text-right">
                        <span
                          className="font-montserrat font-black text-lg leading-none transition-colors duration-300"
                          style={{ color: isActive ? "#E87722" : "rgba(26,43,95,0.25)" }}
                        >
                          {event.year}
                        </span>
                      </div>

                      {/* Node on the track */}
                      <div className="flex-shrink-0 relative z-10 mt-[6px]">
                        <div
                          className="w-2.5 h-2.5 rounded-full border-2 transition-all duration-300"
                          style={{
                            borderColor: isActive ? "#E87722" : "rgba(26,43,95,0.2)",
                            backgroundColor: isActive ? "#E87722" : "transparent",
                          }}
                        />
                      </div>

                      {/* Event card */}
                      <div
                        className="flex-1 rounded-xl border px-4 py-3 mb-3 transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-[1px]"
                        style={{
                          backgroundColor: isActive ? "white" : "#fafafa",
                          borderColor: isActive ? "rgba(26,43,95,0.08)" : "rgba(26,43,95,0.04)",
                          boxShadow: isActive ? "0 1px 4px rgba(0,0,0,0.05)" : "none",
                        }}
                      >
                        <p
                          className="font-manrope text-sm leading-relaxed transition-colors duration-300"
                          style={{ color: isActive ? "rgba(45,45,45,0.8)" : "rgba(45,45,45,0.3)" }}
                        >
                          {event.event}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </SubSectionWrapper>

          {/* Sub-Section 2: About FPSOs */}
          <SubSectionWrapper id="about-sub-2">
            <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.3em] uppercase block mb-3">
              About FPSOs
            </span>
            <p className="font-manrope text-[#2D2D2D]/70 text-base leading-relaxed mb-5">
              A Floating Production, Storage and Offloading vessel — or FPSO — is one of the most sophisticated pieces of energy infrastructure in the world. Moored offshore above a producing oilfield, an FPSO processes crude oil extracted from the seabed, stores it in its hull, and periodically offloads it to tankers for export — all without ever coming to shore.
            </p>
            <p className="font-manrope text-[#2D2D2D]/70 text-base leading-relaxed mb-5">
              FPSOs are the workhorses of deepwater and offshore oil production. They can process tens of thousands of barrels per day, store hundreds of thousands of barrels at a time, and operate continuously for years in some of the world's most demanding marine environments.
            </p>
            <p className="font-manrope text-[#2D2D2D]/70 text-base leading-relaxed mb-5">
              Century Group owns three of them outright — <span className="text-[#1A2B5F] font-semibold">Tamara Tokoni</span>, <span className="text-[#1A2B5F] font-semibold">Tamara Nanaye</span>, and <span className="text-[#1A2B5F] font-semibold">Tamara El-Mina</span>. We are the only indigenous Nigerian company that can say that. And we operate them to a standard that has earned the trust of Shell, NNPC, ExxonMobil, and TotalEnergies.
            </p>
            {/* FPSO Diagram */}
            <div className="bg-[#1A2B5F] rounded-2xl p-6 lg:p-10 overflow-hidden">
              <svg viewBox="0 0 600 280" className="w-full" style={{ maxHeight: 260 }}>
                {/* Water */}
                <rect x="0" y="195" width="600" height="85" fill="#0A4A7C" opacity="0.35" rx="4" />
                <path d="M0 195 Q75 190 150 195 Q225 200 300 195 Q375 190 450 195 Q525 200 600 195 L600 200 Q525 205 450 200 Q375 195 300 200 Q225 205 150 200 Q75 195 0 200 Z" fill="#0A4A7C" opacity="0.3" />
                {/* Hull */}
                <path d="M70 172 L530 172 L548 204 L52 204 Z" fill="#2D4A8A" stroke="#4A6AA8" strokeWidth="1.5" />
                {/* Main deck */}
                <rect x="90" y="132" width="420" height="42" fill="#3A5A9A" stroke="#4A6AA8" strokeWidth="1.5" rx="4" />
                {/* Superstructure / Production Deck */}
                <rect x="110" y="88" width="165" height="46" fill="#2D4A8A" stroke="#4A6AA8" strokeWidth="1.5" rx="3" />
                <rect x="120" y="72" width="145" height="20" fill="#243D80" stroke="#4A6AA8" strokeWidth="1" rx="2" />
                {[132, 157, 182, 207, 232].map((x) => (
                  <rect key={x} x={x} y="78" width="13" height="9" fill="#6A9AC4" rx="2" opacity="0.8" />
                ))}
                {/* Storage tanks */}
                <ellipse cx="355" cy="132" rx="42" ry="20" fill="#243D80" stroke="#4A6AA8" strokeWidth="1.5" />
                <ellipse cx="435" cy="133" rx="36" ry="18" fill="#243D80" stroke="#4A6AA8" strokeWidth="1.5" />
                {/* Flare tower */}
                <line x1="490" y1="132" x2="480" y2="58" stroke="#4A6AA8" strokeWidth="2.5" />
                <path d="M478 58 Q483 47 480 42 Q485 46 488 53 Q490 47 493 44 Q496 52 486 60 Z" fill="#E87722" />
                <circle cx="484" cy="54" r="7" fill="#E87722" opacity="0.2" />
                {/* Offloading buoy */}
                <line x1="195" y1="204" x2="175" y2="248" stroke="#4A6AA8" strokeWidth="2" strokeDasharray="5,3" />
                <circle cx="170" cy="253" r="13" fill="#2D4A8A" stroke="#E87722" strokeWidth="2" />
                {/* Labels */}
                <text x="193" y="76" fill="#E87722" fontSize="11" fontFamily="Montserrat, sans-serif" fontWeight="bold" textAnchor="middle">PRODUCTION DECK</text>
                <line x1="193" y1="80" x2="193" y2="90" stroke="#E87722" strokeWidth="1.5" />
                <text x="395" y="110" fill="#8BACC0" fontSize="10" fontFamily="Manrope, sans-serif" textAnchor="middle">STORAGE TANKS</text>
                <line x1="395" y1="114" x2="395" y2="122" stroke="#8BACC0" strokeWidth="1" />
                <text x="510" y="46" fill="#8BACC0" fontSize="10" fontFamily="Manrope, sans-serif" textAnchor="start">FLARE TOWER</text>
                <text x="148" y="268" fill="#8BACC0" fontSize="10" fontFamily="Manrope, sans-serif" textAnchor="middle">OFFLOADING BUOY</text>
              </svg>
            </div>
          </SubSectionWrapper>

          {/* Sub-Section 3: Energy Transition */}
          <SubSectionWrapper id="about-sub-3">
            <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.3em] uppercase block mb-3" id="energy-transition">
              Energy Transition
            </span>
            <h3 className="font-montserrat font-black text-[#1A2B5F] text-2xl lg:text-3xl mb-3">
              Securing Today. Building Tomorrow.
            </h3>
            <p className="font-manrope text-[#2D2D2D]/70 text-base leading-relaxed mb-5">
              Nigeria's energy transition is not a distant horizon. It is a present imperative — and Century Group is already executing against it.
            </p>
            <p className="font-manrope text-[#2D2D2D]/70 text-base leading-relaxed mb-5">
              Through <span className="text-[#1A2B5F] font-semibold">GasPlus Synergy Limited</span>, our dedicated LNG distribution subsidiary, Century Group has signed a 10-year Sales and Purchase Agreement with the Nigerian LNG Limited (NLNG) to distribute up to 1 million metric tonnes of liquefied natural gas per annum to Nigeria's domestic market.
            </p>
            <p className="font-manrope text-[#2D2D2D]/70 text-base leading-relaxed mb-5">
              Operating through a ship-to-shore virtual pipeline with Lekki Deep Seaport as the designated terminal, GasPlus is bringing cleaner, more affordable energy to Nigerian homes, businesses, and industries — directly supporting the United Nations Sustainable Development Goal 7 on affordable and clean energy for all.
            </p>
            <p className="font-manrope text-[#2D2D2D]/70 text-base leading-relaxed mb-5">
              At the same time, Century Exploration & Production Limited is actively pursuing E&P opportunities across <span className="text-[#1A2B5F] font-semibold">Ghana, Uganda, Gabon, Sierra Leone, and Liberia</span> — building an African E&P platform for the next generation. The energy future of this continent will be built from within. We are building it.
            </p>

            {/* Ship-to-Shore Infographic */}
            <div className="bg-white border border-[#1A2B5F]/8 rounded-2xl p-6 shadow-sm">
              <p className="font-montserrat font-bold text-[#1A2B5F] text-xs mb-5 text-center tracking-[0.2em] uppercase">
                Ship-to-Shore Virtual Pipeline Model
              </p>
              <div className="flex items-start justify-between overflow-x-auto gap-2">
                {[
                  { label: "NLNG\nProduction", icon: "🏭", sublabel: "Bonny Island" },
                  { label: "LNG\nCarrier", icon: "🚢", sublabel: "Transit vessel" },
                  { label: "Lekki Deep\nSeaport", icon: "⚓", sublabel: "1M MTPA terminal" },
                  { label: "Domestic\nDistribution", icon: "🏭", sublabel: "National supply" },
                ].map((step, i, arr) => (
                  <div key={i} className="flex items-center" style={{ flexShrink: 0 }}>
                    <div className="flex flex-col items-center gap-2 w-[110px]">
                      <div className="w-16 h-16 rounded-2xl bg-[#F0F4F8] flex items-center justify-center text-2xl shadow-sm border border-[#1A2B5F]/8">
                        {step.icon}
                      </div>
                      <span className="font-montserrat font-bold text-[#1A2B5F] text-[10px] text-center leading-tight whitespace-pre-line">
                        {step.label}
                      </span>
                      <span className="font-manrope text-[#2D2D2D]/45 text-[10px] text-center">
                        {step.sublabel}
                      </span>
                    </div>
                    {i < arr.length - 1 && (
                      <div className="flex items-center gap-0 mx-1 mb-7">
                        <div className="w-6 h-[2px] bg-[#E87722]/40" />
                        <div className="w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[7px] border-l-[#E87722]/60" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </SubSectionWrapper>

          {/* Sub-Section 4: Operational Integrity */}
          <SubSectionWrapper id="about-sub-4">
            <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.3em] uppercase block mb-3" id="operational-integrity">
              Operational Integrity
            </span>
            <h3 className="font-montserrat font-black text-[#1A2B5F] text-2xl lg:text-3xl mb-3">
              Goal Zero. Not a Policy. A Promise.
            </h3>
            <p className="font-manrope text-[#2D2D2D]/70 text-base leading-relaxed mb-5">
              At Century Group, safety is not what happens when an auditor visits. It is what happens at 2am on an FPSO in Nigerian waters, when a technician stops a job because conditions have changed. It is the culture built over 22 years — and the standard we hold ourselves to every single day.
            </p>

            {/* QHSE Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-5">
              {[
                { value: "0", label: "Fatalities", highlight: true },
                { value: "0", label: "Lost Time Injuries", highlight: true },
                { value: "0", label: "Tier 1 & 2 Hydrocarbon Spills", highlight: true },
                { value: "5,411,580", label: "Total Man-Hours Worked", highlight: false },
                { value: "10,713 / 10,725", label: "Safety Observations Closed", highlight: false },
                { value: "3", label: "ISO Certifications", highlight: false },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`rounded-xl p-5 text-center border ${
                    stat.highlight
                      ? "bg-[#E87722]/10 border-[#E87722]/30"
                      : "bg-white border-[#1A2B5F]/8 shadow-sm"
                  }`}
                >
                  <div
                    className={`font-montserrat font-black text-3xl lg:text-4xl mb-1 ${
                      stat.highlight ? "text-[#E87722]" : "text-[#1A2B5F]"
                    }`}
                  >
                    {stat.value}
                  </div>
                  <p className={`font-manrope text-xs ${stat.highlight ? "text-[#2D2D2D]/60" : "text-[#2D2D2D]/55"}`}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Vessel LTI Records */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
              {[
                { vessel: "FPSO Tamara El-Mina", record: "1,000 consecutive LTI-free days" },
                { vessel: "FPSO Tamara Tokoni", record: "365 consecutive LTI-free days" },
                { vessel: "Port of Kidney Island", record: "5,500,000+ LTI-free man-hours" },
              ].map((v) => (
                <div key={v.vessel} className="bg-[#F8F8F6] border border-[#1A2B5F]/8 rounded-xl p-4">
                  <div className="w-2 h-2 rounded-full bg-[#E87722] mb-3" />
                  <p className="font-montserrat font-bold text-[#1A2B5F] text-xs mb-1">{v.vessel}</p>
                  <p className="font-manrope text-[#2D2D2D]/60 text-xs">{v.record}</p>
                </div>
              ))}
            </div>

            <p className="font-manrope text-[#2D2D2D]/65 text-sm leading-relaxed border-l-2 border-[#E87722] pl-4 italic mb-4">
              "Our Goal Zero commitment — zero fatalities, zero lost-time injuries, zero spills — is not a policy. It is the operating standard we hold ourselves to every day, on every asset, in every environment."
            </p>
            <p className="font-manrope text-[#2D2D2D]/50 text-xs tracking-wide">
              Certified to ISO 9001:2015 | ISO 14001:2015 | ISO 45001:2018
            </p>
          </SubSectionWrapper>

          {/* Sub-Section 5: Our People */}
          <SubSectionWrapper id="about-sub-5">
            <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.3em] uppercase block mb-3" id="our-people">
              Our People
            </span>
            <h3 className="font-montserrat font-black text-[#1A2B5F] text-2xl lg:text-3xl mb-3">
              15,000+ Lives Changed. And Counting.
            </h3>
            <p className="font-manrope text-[#2D2D2D]/70 text-base leading-relaxed mb-4">
              Century Group was built on a conviction that Nigeria's energy industry should be built by Nigerians — and that the prosperity it generates should flow back into Nigerian communities and Nigerian careers.
            </p>
            <p className="font-manrope text-[#2D2D2D]/70 text-base leading-relaxed mb-4">
              Through <span className="text-[#1A2B5F] font-semibold">Global Manning Resources Limited</span>, we identify, recruit, train, and deploy Nigerian talent across every level of our operations — from entry-level deck crew to senior engineers and operational managers. We have created over 15,000 direct and indirect jobs since 2002.
            </p>
            <p className="font-manrope text-[#2D2D2D]/70 text-base leading-relaxed mb-4">
              But our investment in people goes beyond employment. Through our community programmes we have built libraries, delivered health initiatives, supported youth development through sports, and run skills acquisition programmes that open doors for young Nigerians into the energy industry and beyond.
            </p>
            <p className="font-manrope text-[#2D2D2D]/65 text-sm leading-relaxed border-l-2 border-[#E87722] pl-4 italic mb-6">
              "We don't just operate in the energy industry. We helped build it — and we built it with Nigerian hands."
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=500&q=75",
                  label: "Offshore Crew",
                  desc: "World-class Nigerian engineers and technicians operating FPSOs to the highest global standards.",
                },
                {
                  image: "https://images.unsplash.com/photo-1573496799822-6bd8b02ef1a2?w=500&q=75",
                  label: "Community Programme",
                  desc: "Investing in host communities through education, infrastructure, and youth skills development.",
                },
                {
                  image: "https://images.unsplash.com/photo-1573497019236-17f8177b81e8?w=500&q=75",
                  label: "Female Staff Development",
                  desc: "Championing women in technical and leadership roles across every tier of the energy sector.",
                },
              ].map((card) => (
                <div
                  key={card.label}
                  className="group relative rounded-xl overflow-hidden aspect-[3/4] cursor-pointer hover:scale-[1.02] transition-all duration-300"
                >
                  <img
                    src={card.image}
                    alt={card.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A2B5F]/85 via-[#1A2B5F]/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h4 className="font-montserrat font-bold text-white text-sm mb-1">{card.label}</h4>
                    <p className="font-manrope text-white/65 text-xs leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </SubSectionWrapper>
        </div>
      </div>
    </section>
  );
}
