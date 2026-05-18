const testimonials = [
  {
    quote:
      "Peak Shield showed up the same day after the storm. Fixed our leak in a few hours and the price was fair. Highly recommend.",
    name: "Mike T.",
    location: "Springfield",
  },
  {
    quote:
      "We needed a full roof replacement and they made the whole process easy. Clean work, great crew, and they cleaned up everything after.",
    name: "Sarah K.",
    location: "Riverside",
  },
  {
    quote:
      "Called them at 9pm for an emergency and they were here by 7am. Saved us from serious water damage. These guys are the real deal.",
    name: "James R.",
    location: "Oakwood",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#0f172a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-black text-white mb-3">
            What Our Customers Say
          </h2>
          <div className="w-16 h-1 bg-[#f97316] mx-auto rounded-full" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-xl shadow-lg border-t-4 border-[#f97316] p-6 flex flex-col gap-4"
            >
              {/* Stars */}
              <div className="text-[#f97316] text-xl tracking-wide">
                ★★★★★
              </div>

              {/* Quote */}
              <p className="text-gray-600 text-sm leading-relaxed flex-1 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Attribution */}
              <div className="border-t border-gray-100 pt-4">
                <p className="text-[#0f172a] font-bold text-sm">{t.name}</p>
                <p className="text-gray-400 text-xs">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
