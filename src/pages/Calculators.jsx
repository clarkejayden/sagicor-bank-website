import { useState } from 'react';
import { MortgageCalc } from '../components/calculators/MortgageCalc';
import { SavingsCalc } from '../components/calculators/SavingsCalc';
import { LoanCalc } from '../components/calculators/LoanCalc';
import { PublicFooter } from '../components/layout/Footer';

const tabs = [
  { id: 'mortgage', label: 'Mortgage Calculator' },
  { id: 'savings', label: 'Savings Goal Calculator' },
  { id: 'loan', label: 'Loan Repayment Calculator' },
];

export default function Calculators() {
  const [active, setActive] = useState('mortgage');

  return (
    <>
      <div className="max-w-5xl mx-auto px-4 py-12">
        <h1 className="font-serif text-3xl text-center mb-2">Financial Calculators</h1>
        <p className="text-center text-gray-600 mb-8">Plan your financial future with our interactive tools</p>

        <div className="flex flex-wrap gap-2 justify-center mb-8" role="tablist" aria-label="Calculator types">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active === tab.id}
              onClick={() => setActive(tab.id)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium min-h-[44px] transition-colors ${
                active === tab.id
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div role="tabpanel">
          {active === 'mortgage' && <MortgageCalc />}
          {active === 'savings' && <SavingsCalc />}
          {active === 'loan' && <LoanCalc />}
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
