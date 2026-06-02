import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle } from '../ui/Card';
import { Input } from '../ui/Input';
import { calculateLoanRepayment, formatJMD, formatDate } from '../../utils/formatCurrency';
import { BalanceLineChart } from '../charts/BalanceLineChart';

export function LoanCalc() {
  const [amount, setAmount] = useState(2000000);
  const [rate, setRate] = useState(12);
  const [term, setTerm] = useState(36);

  const results = useMemo(
    () => calculateLoanRepayment(Number(amount), Number(rate), Number(term)),
    [amount, rate, term]
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Loan Repayment Calculator</CardTitle>
      </CardHeader>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <Input label="Loan Amount (JMD)" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} min="0" />
          <Input label="Annual Interest Rate (%)" type="number" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)} min="0" />
          <Input label="Term (months)" type="number" value={term} onChange={(e) => setTerm(e.target.value)} min="1" />
        </div>
        <div className="space-y-4">
          {[
            { label: 'Monthly Payment', value: results.monthlyPayment },
            { label: 'Total Interest', value: results.totalInterest },
          ].map(({ label, value }) => (
            <motion.div key={label} className="p-4 bg-bg-light rounded-lg" animate={{ scale: [1, 1.02, 1] }} transition={{ duration: 0.3 }}>
              <p className="text-sm text-gray-600">{label}</p>
              <p className="font-serif text-2xl text-primary">{formatJMD(value)}</p>
            </motion.div>
          ))}
          <div className="p-4 bg-bg-light rounded-lg">
            <p className="text-sm text-gray-600">Payoff Date</p>
            <p className="font-serif text-2xl text-primary">{formatDate(results.payoffDate)}</p>
          </div>
        </div>
      </div>
      {results.schedule.length > 0 && (
        <div className="mt-6">
          <h4 className="font-medium mb-3">Remaining Balance Over Time</h4>
          <BalanceLineChart data={results.schedule} />
        </div>
      )}
    </Card>
  );
}
