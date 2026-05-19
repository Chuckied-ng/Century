import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

interface CounterProps {
  target: string;
  duration?: number;
  triggered: boolean;
}

function AnimatedCounter({ target, duration = 2000, triggered }: CounterProps) {
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!triggered) return;

    // Extract numeric part
    const match = target.match(/[\d,]+/);
    if (!match) {
      setDisplay(target);
      return;
    }
    const numericStr = match[0].replace(/,/g, "");
    const numericVal = parseInt(numericStr, 10);
    const prefix = target.slice(0, target.indexOf(match[0]));
    const suffix = target.slice(target.indexOf(match[0]) + match[0].length);

    let start: number | null = null;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * numericVal);
      const formatted = current.toLocaleString();
      setDisplay(prefix + formatted + suffix);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [triggered, target, duration]);

  return <span>{triggered ? display : "0"}</span>;
}

const tiles = [
  {
    label: "REPORTING PERIOD",
    value: "5,411,580",
    sub: "Safe man-hours worked across FPSO fleet",
  },
  {
    label: "PRODUCTION",
    value: "200,000 bopd",
    sub: "Daily production contribution to Nigeria's national output",
  },
  {
    label: "ASSETS",
    value: "$1B+",
    sub: "Total assets under management",
  },
];

const news = [
  "Century Group achieves 1,000 consecutive LTI-free days on FPSO Tamara El-Mina",
  "GasPlus signs 10-year Sales & Purchase Agreement with NLNG for domestic LNG distribution",
];

export default function InfoStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="info-strip" className="bg-white py-12 lg:py-16 border-t border-[#1A2B5F]/10" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Stat Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-[#1A2B5F]/10 mb-10">
          {tiles.map((tile) => (
            <div key={tile.label} className="px-8 py-6 first:pl-0 last:pr-0">
              <span className="font-montserrat text-[#E87722] text-[10px] font-bold tracking-[0.25em] uppercase block mb-2">
                {tile.label}
              </span>
              <div className="font-montserrat text-[#1A2B5F] font-black text-4xl lg:text-5xl mb-2">
                <AnimatedCounter target={tile.value} triggered={triggered} />
              </div>
              <p className="font-manrope text-[#2D2D2D]/55 text-sm leading-relaxed">
                {tile.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-[#1A2B5F]/10 mb-8" />

        {/* News Headlines */}
        <div className="flex flex-col gap-3">
          {news.map((headline, i) => (
            <a
              key={i}
              href="#"
              className="group flex items-center gap-3 font-manrope text-[#2D2D2D]/60 hover:text-[#1A2B5F] text-sm transition-colors duration-200"
            >
              <ArrowRight
                size={14}
                className="text-[#E87722] flex-shrink-0 group-hover:translate-x-1 transition-transform duration-200"
              />
              <span>{headline}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
