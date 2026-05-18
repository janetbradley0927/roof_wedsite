export default function TrustBar() {
  const items = [
    "Licensed & Insured",
    "10+ Years Experience",
    "24/7 Emergency Service",
    "Free Inspections",
  ];

  return (
    <section className="bg-[#1e293b] py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0">
          {items.map((item, index) => (
            <div
              key={item}
              className={`flex items-center justify-center gap-2 py-2 ${
                index < items.length - 1
                  ? "md:border-r md:border-slate-600"
                  : ""
              }`}
            >
              <span className="text-[#f97316] font-black text-lg leading-none">✓</span>
              <span className="text-white font-semibold text-sm sm:text-base">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
