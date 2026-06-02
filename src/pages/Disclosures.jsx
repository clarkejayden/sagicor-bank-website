import { PublicFooter } from '../components/layout/Footer';

const feeSchedule = [
  { service: 'Monthly Maintenance Fee (Checking)', fee: 'J$500.00' },
  { service: 'Monthly Maintenance Fee (Savings)', fee: 'J$0.00' },
  { service: 'Overdraft Fee (per occurrence)', fee: 'J$1,500.00' },
  { service: 'Domestic Wire Transfer', fee: 'J$2,500.00' },
  { service: 'International Wire Transfer', fee: 'J$5,000.00' },
  { service: 'Stop Payment (per cheque)', fee: 'J$1,000.00' },
  { service: 'Cheque Book (25 leaves)', fee: 'J$750.00' },
  { service: 'ATM Withdrawal (non-Sagicor)', fee: 'J$350.00' },
  { service: 'Account Statement (paper)', fee: 'J$200.00' },
  { service: 'Certificate of Deposit Early Withdrawal', fee: '3 months interest penalty' },
];

export default function Disclosures() {
  return (
    <>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="font-serif text-3xl mb-6">Disclosures &amp; Legal Information</h1>

        <div className="space-y-10 text-gray-700 leading-relaxed">
          <section>
            <h2 className="font-serif text-xl mb-3 text-neutral-dark">RESPA Disclosure</h2>
            <p>Under the Real Estate Settlement Procedures Act (RESPA), Sagicor Bank provides borrowers with good faith estimates of settlement costs, information about business relationships between settlement service providers, and disclosures regarding affiliated business arrangements. Borrowers have the right to shop for settlement services and cannot be required to use a particular provider.</p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3 text-neutral-dark">Truth in Lending Act (TILA / Regulation Z)</h2>
            <p>Sagicor Bank complies with the Truth in Lending Act and Regulation Z, providing clear disclosure of credit terms including Annual Percentage Rate (APR), finance charges, amount financed, total of payments, and payment schedule. For variable-rate products, we disclose how rates may change and provide periodic statements reflecting current terms. Right of rescission applies to certain home-secured transactions within three business days of closing.</p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3 text-neutral-dark">Terms of Service</h2>
            <p>By accessing Sagicor Bank&apos;s online banking platform, you agree to comply with our terms of service, including maintaining the confidentiality of your credentials, reporting unauthorized access promptly, and using the platform only for lawful purposes. We reserve the right to modify services and terms with appropriate notice.</p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3 text-neutral-dark">Accessibility Statement</h2>
            <p>Sagicor Bank is committed to ensuring digital accessibility for people with disabilities. We continually improve the user experience for everyone and apply relevant accessibility standards including WCAG 2.2 Level AA. If you encounter accessibility barriers, please contact us at accessibility@sagicorjamaica.com or call 888-SAGICOR (724-4267).</p>
          </section>

          <section>
            <h2 className="font-serif text-xl mb-3 text-neutral-dark">Rate &amp; Fee Schedule</h2>
            <div className="table-scroll">
              <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    <th className="py-3 px-4 font-semibold text-neutral-dark">Service</th>
                    <th className="py-3 px-4 font-semibold text-neutral-dark">Fee</th>
                  </tr>
                </thead>
                <tbody>
                  {feeSchedule.map(({ service, fee }) => (
                    <tr key={service} className="border-t border-gray-100">
                      <td className="py-3 px-4">{service}</td>
                      <td className="py-3 px-4 font-medium">{fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-gray-500 mt-3">Fees effective as of May 1, 2026. Subject to change with 30 days notice.</p>
          </section>
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
