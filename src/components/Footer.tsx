import Link from "next/link";

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
  { label: "Emergency", href: "tel:5558472910" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1e293b] text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1: Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M16 2L3 10v4h2v14h22V14h2v-4L16 2z" fill="#f97316" />
                <path d="M12 28V20h8v8" fill="#1e293b" stroke="#fff" strokeWidth="1.5" />
                <path d="M16 2L3 10h26L16 2z" fill="#ea6c0a" />
              </svg>
              <span className="text-white font-bold text-base">
                Peak Shield <span className="text-[#f97316]">Roofing</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Your trusted local roofing experts. Quality work, honest pricing,
              and a warranty you can count on.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {/* Facebook */}
              <a
                href="#"
                aria-label="Facebook"
                className="bg-slate-700 hover:bg-[#f97316] text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="#"
                aria-label="Instagram"
                className="bg-slate-700 hover:bg-[#f97316] text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </a>
              {/* Google */}
              <a
                href="#"
                aria-label="Google Reviews"
                className="bg-slate-700 hover:bg-[#f97316] text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.35 11.1H12.18V13.83H18.69C18.36 17.64 15.19 19.27 12.19 19.27C8.36 19.27 5 16.25 5 12C5 7.9 8.2 4.73 12.2 4.73C15.29 4.73 17.1 6.7 17.1 6.7L19 4.72C19 4.72 16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12C2.03 17.05 6.16 22 12.25 22C17.6 22 21.5 18.33 21.5 12.91C21.5 11.76 21.35 11.1 21.35 11.1Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-5">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#f97316] text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-white font-bold text-base mb-5">Contact Us</h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-0.5">📞</span>
                <a href="tel:5558472910" className="hover:text-[#f97316] transition-colors">
                  (555) 847-2910
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5">✉️</span>
                <a href="mailto:info@peakshieldroofing.com" className="hover:text-[#f97316] transition-colors">
                  info@peakshieldroofing.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5">📍</span>
                <span>123 Main Street, Your City, ST 00000</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5">🕐</span>
                <div>
                  <p>Mon–Fri: 7am – 6pm</p>
                  <p>Sat: 8am – 4pm</p>
                  <p className="text-[#f97316] font-semibold">24/7 Emergency Line</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Peak Shield Roofing. All rights reserved.</p>
          <p className="font-medium text-gray-400">Licensed • Insured • Bonded</p>
        </div>
      </div>
    </footer>
  );
}
