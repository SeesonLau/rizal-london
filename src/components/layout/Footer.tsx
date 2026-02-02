import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-neutral-300 border-t border-neutral-800 mt-20">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-display font-semibold text-neutral-100 mb-4">
              About This Exhibition
            </h3>
            <p className="text-sm leading-relaxed text-neutral-400">
              An interactive digital exhibition documenting Jose Rizal's transformative
              10-month stay in London from May 1888 to March 1889.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-display font-semibold text-neutral-100 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-primary-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/chronological" className="hover:text-primary-400 transition-colors">
                  Chronological Timeline
                </Link>
              </li>
              <li>
                <Link href="/thematic" className="hover:text-primary-400 transition-colors">
                  Thematic Sections
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-display font-semibold text-neutral-100 mb-4">
              Resources
            </h3>
            <p className="text-sm leading-relaxed text-neutral-400">
              Sources include historical records, scholarly research, and archival materials
              about Dr. Jose Rizal's life and work during his London period.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-neutral-500">
              Educational exhibition about Philippine history and Jose Rizal
            </p>
            <p className="text-sm text-neutral-500">
              May 1888 - March 1889
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
