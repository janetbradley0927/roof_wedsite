const features = [
  {
    icon: "⚡",
    title: "Fast Response",
    description:
      "On-site within 24 hours. Emergency calls answered immediately.",
  },
  {
    icon: "🏆",
    title: "Premium Materials",
    description:
      "We use only manufacturer-certified shingles and underlayment.",
  },
  {
    icon: "🛡️",
    title: "Warranty Included",
    description: "Every job comes with a 10-year workmanship warranty.",
  },
  {
    icon: "💬",
    title: "Clear Communication",
    description:
      "You'll know exactly what we're doing and what it costs. No surprises.",
  },
];

const stats = [
  { value: "500+", label: "Roofs Completed" },
  { value: "10+", label: "Years in Business" },
  { value: "98%", label: "Customer Satisfaction" },
  { value: "24/7", label: "Emergency Service" },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <h2 className="text-4xl font-black text-[#0f172a] mb-3">
              Why Homeowners Trust Us
            </h2>
            <div className="w-16 h-1 bg-[#f97316] mb-6 rounded-full" />
            <p className="text-gray-500 text-lg mb-10 leading-relaxed">
              We built our reputation one roof at a time. Every project gets the
              same attention to detail — whether it&apos;s a small repair or a
              complete replacement.
            </p>

            <div className="flex flex-col gap-7">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4 items-start">
                  <div className="text-3xl leading-none mt-0.5 shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-[#0f172a] font-bold text-lg mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Stats */}
          <div className="bg-[#0f172a] rounded-2xl p-8 shadow-2xl">
            <h3 className="text-white font-bold text-xl mb-8 text-center">
              Our Track Record
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#1e293b] rounded-xl p-6 text-center"
                >
                  <div className="text-[#f97316] font-black text-4xl mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-300 text-sm font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
