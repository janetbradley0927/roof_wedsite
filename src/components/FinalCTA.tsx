import Link from "next/link";

export default function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative py-24 bg-[#0f172a] overflow-hidden"
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, transparent, transparent 40px, rgba(255,255,255,0.02) 40px, rgba(255,255,255,0.02) 80px)",
      }}
    >
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight">
          Don&apos;t Wait Until It&apos;s Too Late
        </h2>
        <p className="text-gray-300 text-lg mb-10 leading-relaxed max-w-xl mx-auto">
          A small leak today becomes a major repair tomorrow. Get your free roof
          inspection and protect your home.
        </p>

        <Link
          href="#contact"
          className="inline-block bg-[#f97316] hover:bg-orange-500 text-white font-black text-xl px-10 py-5 rounded-xl transition-colors shadow-2xl shadow-orange-900/50 mb-6"
        >
          Book Free Inspection
        </Link>

        <div className="flex flex-col items-center gap-2">
          <a
            href="tel:5558472910"
            className="text-gray-300 hover:text-white font-semibold text-lg transition-colors"
          >
            📞 (555) 847-2910
          </a>
          <p className="text-[#f97316] font-semibold text-sm">
            🕐 Same-day appointments available
          </p>
        </div>
      </div>
    </section>
  );
}
