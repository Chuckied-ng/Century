import { ArrowRight } from "lucide-react";

const articles = [
  {
    category: "QHSE",
    title: "Our QHSE Performance — Goal Zero in Practice",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=75",
  },
  {
    category: "ESG",
    title: "ESG at Century Group — Outcomes, Not Aspirations",
    image: "https://images.unsplash.com/photo-1581093196277-9f608bb3b511?w=600&q=75",
  },
  {
    category: "Careers",
    title: "Build Your Career at the Heart of West Africa's Energy Industry",
    image: "https://images.unsplash.com/photo-1573496799822-6bd8b02ef1a2?w=600&q=75",
  },
];

export default function ContinueReading() {
  return (
    <section id="continue-reading" className="bg-[#F8F8F6] py-20 lg:py-28 border-t border-[#1A2B5F]/8">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-14">
          <span className="font-montserrat text-[#E87722] text-[11px] font-bold tracking-[0.3em] uppercase block mb-4">
            Continue Reading
          </span>
          <h2 className="font-montserrat font-black text-[#1A2B5F] text-3xl lg:text-4xl">
            Explore more from Century Group.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <a
              key={article.title}
              href="#"
              className="group bg-white border border-[#1A2B5F]/10 rounded-2xl overflow-hidden flex flex-col hover:shadow-xl hover:border-[#1A2B5F]/20 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <span className="absolute top-4 left-4 font-montserrat text-[#E87722] text-[10px] font-bold tracking-[0.25em] uppercase bg-white px-2.5 py-1 rounded-full">
                  {article.category}
                </span>
              </div>
              {/* Content */}
              <div className="p-6">
                <h3 className="font-montserrat font-bold text-[#1A2B5F] text-lg leading-snug mb-4 group-hover:text-[#E87722] transition-colors duration-200">
                  {article.title}
                </h3>
                <div className="flex items-center gap-2 text-[#E87722] font-manrope text-sm font-semibold">
                  Read more
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
