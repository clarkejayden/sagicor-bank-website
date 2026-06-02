import { Link } from 'react-router-dom';
import { Lock, Shield } from 'lucide-react';

export function SecureFooter() {
  return (
    <div className="flex items-center justify-center gap-2 py-3 text-sm text-gray-600 border-t border-gray-200">
      <Lock size={16} className="text-primary" aria-hidden="true" />
      <span>Secure Connection</span>
      <span className="mx-2 text-gray-300">|</span>
      <Shield size={16} className="text-primary" aria-hidden="true" />
      <span>256-bit SSL Encryption</span>
    </div>
  );
}

export function FdicBadge({ className = '' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div
        className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"
        aria-hidden="true"
      >
        <Shield size={20} className="text-primary" />
      </div>
      <div className="text-xs text-gray-600">
        <p className="font-semibold text-neutral-dark">FDIC Insured</p>
        <p>Deposits protected up to applicable limits</p>
      </div>
    </div>
  );
}

export function PublicFooter() {
  return (
    <footer className="bg-neutral-dark text-gray-300" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-serif text-white text-lg mb-4">Sagicor Bank</h3>
            <p className="text-sm leading-relaxed">
              Banking with confidence — wherever life takes you. Member FDIC.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/disclosures" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="/disclosures" className="hover:text-white transition-colors">RESPA Disclosures</Link></li>
              <li><Link to="/disclosures" className="hover:text-white transition-colors">Rate &amp; Fee Schedule</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/disclosures" className="hover:text-white transition-colors">Accessibility Statement</Link></li>
              <li><a href="#careers" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              <li>
                <a
                  href="https://www.openstreetmap.org/#map=12/17.9714/-76.7936"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Branch &amp; ATM Locator
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              {['LinkedIn', 'Facebook', 'Instagram', 'X'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                  aria-label={`Follow us on ${social}`}
                >
                  <span className="text-xs font-bold">{social[0]}</span>
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm">888-SAGICOR (724-4267)</p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700 text-xs leading-relaxed space-y-3">
          <p>
            Truth in Lending Act (TILA) Disclosure: The Annual Percentage Rate (APR) shown is based on
            your creditworthiness and may vary. All loans subject to credit approval. Fees and charges
            may apply. Please refer to our Rate &amp; Fee Schedule for complete details.
          </p>
          <p>
            FDIC Notice: Deposits are insured by the Federal Deposit Insurance Corporation (FDIC) up to
            the maximum amount allowed by law. Sagicor Bank Jamaica is an equal housing lender.
          </p>
          <p className="text-gray-400">&copy; {new Date().getFullYear()} Sagicor Bank Jamaica. All rights reserved.</p>
        </div>
      </div>
      <SecureFooter />
    </footer>
  );
}
