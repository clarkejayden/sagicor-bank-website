import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle } from '../ui/Card';
import { Input } from '../ui/Input';
import { calculateMortgage, formatJMD } from '../../utils/formatCurrency';
import { AmortizationChart } from '../charts/AmortizationChart';

export function MortgageCalc() {
  const [homePrice, setHomePrice] = useState(15000000);
  const [downPayment, setDownPayment] = useState(3000000);
  const [rate, setRate] = useState(7.5);
  const [years, setYears] = useState(25);

  const results = useMemo(
    () => calculateMortgage(Number(homePrice), Number(downPayment), Number(rate), Number(years)),
    [homePrice, downPayment, rate, years]
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mortgage Calculator</CardTitle>
      </CardHeader>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <Input
            label="Home Price (JMD)"
            type="number"
            value={homePrice}
            onChange={(e) => setHomePrice(e.target.value)}
            min="0"
          />
          <Input
            label="Down Payment (JMD)"
            type="number"
            value={downPayment}
            onChange={(e) => setDownPayment(e.target.value)}
            min="0"
          />
          <Input
            label="Interest Rate (%)"
            type="number"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            min="0"
          />
          <Input
            label="Loan Term (years)"
            type="number"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            min="1"
            max="40"
          />
        </div>
        <div className="space-y-4">
          {[
            { label: 'Monthly Payment', value: results.monthlyPayment },
            { label: 'Total Interest', value: results.totalInterest },
            { label: 'Total Cost', value: results.totalCost },
          ].map(({ label, value }) => (
            <motion.div
              key={label}
              className="p-4 bg-bg-light rounded-lg"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-sm text-gray-600">{label}</p>
              <p className="font-serif text-2xl text-primary">{formatJMD(value)}</p>
            </motion.div>
          ))}
        </div>
      </div>
      {results.schedule.length > 0 && (
        <div className="mt-6">
          <h4 className="font-medium mb-3">Amortization Schedule</h4>
          <AmortizationChart data={results.schedule} />
        </div>
      )}
    </Card>
  );
}
