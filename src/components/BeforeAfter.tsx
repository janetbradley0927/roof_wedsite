import Link from "next/link";

const pairs = [
  {
    label: "Shingle Repair",
    before: "/images/before-1.svg",
    after: "/images/after-1.svg",
  },
  {
    label: "Full Replacement",
    before: "/images/before-2.svg",
    after: "/images/after-2.svg",
  },
  {
    label: "Flat Roof Restore",
    before: "/images/before-3.svg",
    after: "/images/after-3.svg",
  },
];

export default function BeforeAfter() {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-black text-[#0f172a] mb-3">
            Real Results
          </h2>
          <div className="w-16 h-1 bg-[#f97316] mx-auto mb-4 rounded-full" />
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            See the difference we make — before and after every job.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pairs.map((pair) => (
            <div
              key={pair.label}
              className="rounded-xl overflow-hidden shadow-md border border-gray-100"
            >
              {/* Images side by side */}
              <div className="flex h-52">
                {/* Before */}
                <div className="relative w-1/2 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pair.before}
                    alt={`Before ${pair.label}`}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded z-10">
                    BEFORE
                  </span>
                </div>
                {/* Divider */}
                <div className="w-0.5 bg-white z-10 shrink-0" />
                {/* After */}
                <div className="relative w-1/2 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pair.after}
                    alt={`After ${pair.label}`}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 bg-green-600 text-white text-xs font-bold px-2 py-0.5 rounded z-10">
                    AFTER
                  </span>
                </div>
              </div>

              {/* Footer */}
              <div className="bg-gray-50 px-4 py-3 flex items-center justify-between">
                <span className="text-[#0f172a] font-semibold text-sm">
                  {pair.label}
                </span>
                <Link
                  href="#contact"
                  className="text-[#f97316] text-sm font-semibold hover:underline"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
