import Link from "next/link";

const services = [
  {
    title: "Roof Repair",
    description:
      "Fast fixes for leaks, missing shingles, and storm damage. We diagnose the problem and fix it right the first time.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: "Roof Replacement",
    description:
      "Full tear-off and replacement with premium materials. We handle everything from permits to final cleanup.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "Storm Damage",
    description:
      "Emergency response and insurance claim assistance. We document damage and work directly with your insurer.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    title: "Inspections",
    description:
      "Thorough inspections with detailed written reports. Ideal for home buyers, sellers, or annual maintenance.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-black text-[#0f172a] mb-3">
            Our Services
          </h2>
          <div className="w-16 h-1 bg-[#f97316] mx-auto mb-4 rounded-full" />
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            From minor repairs to full replacements — we handle it all.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-xl shadow-md border-l-4 border-[#f97316] p-6 flex flex-col gap-4 hover:-translate-y-1 hover:shadow-xl transition-all duration-200"
            >
              <div>{service.icon}</div>
              <h3 className="text-[#0f172a] font-bold text-xl">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed flex-1">
                {service.description}
              </p>
              <Link
                href="#contact"
                className="text-[#f97316] font-semibold text-sm hover:underline mt-auto"
              >
                Learn More →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
