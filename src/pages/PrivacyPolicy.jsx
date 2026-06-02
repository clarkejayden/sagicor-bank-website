import { PublicFooter } from '../components/layout/Footer';

export default function PrivacyPolicy() {
  return (
    <>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="font-serif text-3xl mb-6">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: May 1, 2026</p>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="font-serif text-xl mb-3 text-neutral-dark">1. Introduction</h2>
            <p>Sagicor Bank Jamaica Limited (&quot;Sagicor Bank,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting your personal data in accordance with the Jamaica Data Protection Act, 2020 and applicable international standards including the General Data Protection Regulation (GDPR) where relevant to our operations.</p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3 text-neutral-dark">2. Data We Collect</h2>
            <p>We collect personal information you provide directly, including name, address, date of birth, national identification number, contact details, financial information, and transaction history. We also collect technical data such as IP addresses, browser type, device identifiers, and cookies when you use our website and online banking services.</p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3 text-neutral-dark">3. How We Use Your Data</h2>
            <p>Your data is used to provide banking services, process transactions, verify identity, comply with legal and regulatory obligations, prevent fraud, improve our services, and communicate with you about your accounts and relevant products.</p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3 text-neutral-dark">4. Data Sharing</h2>
            <p>We may share your information with regulatory authorities, credit bureaus, payment processors, and service providers who assist in delivering our services. We do not sell your personal data to third parties for marketing purposes.</p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3 text-neutral-dark">5. Cookies</h2>
            <p>Our website uses essential and analytics cookies to ensure proper functionality and improve user experience. You may manage cookie preferences through your browser settings. Disabling certain cookies may affect website functionality.</p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3 text-neutral-dark">6. Your Rights</h2>
            <p>Under the Jamaica Data Protection Act, you have the right to access, rectify, erase, restrict processing, and port your personal data. You may also withdraw consent and lodge a complaint with the Office of the Information Commissioner. Contact our Data Protection Officer at privacy@sagicorjamaica.com to exercise these rights.</p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3 text-neutral-dark">7. Data Security</h2>
            <p>We implement industry-standard security measures including 256-bit SSL encryption, multi-factor authentication, access controls, and regular security audits to protect your personal information.</p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3 text-neutral-dark">8. Contact Us</h2>
            <p>For privacy-related inquiries, contact our Data Protection Officer at privacy@sagicorjamaica.com or write to Sagicor Bank Jamaica, 28-48 Barbados Avenue, Kingston 5, Jamaica.</p>
          </section>
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
