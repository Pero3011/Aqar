const footerSections = [
  {
    title: "Prime Regions",
    links: ["Cairo Properties", "Giza Developments", "Alexandria Waterfront"],
  },
  {
    title: "Hotline & Support",
    links: [
      "19000 (Toll-Free Egypt)",
      "concierge@aqar.eg",
      "Fifth Settlement, New Cairo",
    ],
  },
  {
    title: "Security & Terms",
    links: ["Verified Ownership", "Privacy Policy", "Terms of Brokerage"],
  },
];

function Footer() {
  return (
    <footer className="w-full bg-white px-5 md:px-10 py-10">
      {/* Main Footer */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-3">Aqar</h2>

          <p className="text-subText text-base leading-7">
            Authoritative residential and commercial real estate solutions
            across prime Egyptian developments.
          </p>
        </div>

        {/* Footer Sections */}
        {footerSections.map((section, index) => (
          <div key={index}>
            <h3 className="text-lg font-bold text-primary mb-5">
              {section.title}
            </h3>

            <ul className="space-y-3">
              {section.links.map((link, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="text-subText text-base hover:text-primary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 my-8" />

      {/* Bottom Footer */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <p className="text-subText text-sm md:text-base">
          © 2025 Aqar Real Estate Hub. All rights reserved.
        </p>

        <p className="text-gray-500 text-[11px] font-bold tracking-wide uppercase">
          Licensed by Egyptian Real Estate Regulatory Authority
        </p>
      </div>
    </footer>
  );
}

export default Footer;
