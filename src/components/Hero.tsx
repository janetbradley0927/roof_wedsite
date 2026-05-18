import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0f172a]">

      {/* Background illustration */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero-bg.svg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Overlay for text contrast */}
      <div className="absolute inset-0 bg-[#0f172a]/45" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
        <div className="inline-block bg-[#f97316]/20 border border-[#f97316]/50 text-[#f97316] text-sm font-bold px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
          ⚡ 24/7 Emergency Service Available
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tight mb-6">
          Your Roof.{" "}
          <span className="text-[#f97316]">Protected.</span>{" "}
          <br className="hidden md:block" />
          Guaranteed.
        </h1>

        <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-10 leading-relaxed">
          Fast response, quality materials, and workmanship you can trust.
          Serving your city and surrounding areas for over 10 years.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Link
            href="#contact"
            className="bg-[#f97316] hover:bg-orange-500 text-white font-black text-lg px-10 py-4 rounded-lg transition-all shadow-lg shadow-orange-900/40 hover:scale-105"
          >
            Get Free Inspection
          </Link>
          <Link
            href="#gallery"
            className="border-2 border-white text-white hover:bg-white hover:text-[#0f172a] font-bold text-lg px-10 py-4 rounded-lg transition-all hover:scale-105"
          >
            View Our Work
          </Link>
        </div>

        {/* Trust line */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-gray-300 text-sm font-medium">
          <span className="text-yellow-400 text-base tracking-wider">★★★★★</span>
          <span>500+ Roofs Repaired</span>
          <span className="text-gray-500">•</span>
          <span>Fully Licensed &amp; Insured</span>
          <span className="text-gray-500">•</span>
          <span>10-Year Warranty</span>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#1e293b] to-transparent" />
    </section>
  );
}
