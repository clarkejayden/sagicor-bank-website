import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle } from '../ui/Card';
import { Input } from '../ui/Input';
import { calculateSavingsGoal, formatJMD } from '../../utils/formatCurrency';
import { GrowthBar } from '../charts/GrowthBar';

export function SavingsCalc() {
  const [target, setTarget] = useState(5000000);
  const [current, setCurrent] = useState(500000);
  const [monthly, setMonthly] = useState(50000);
  const [rate, setRate] = useState(3.5);

  const results = useMemo(
    () => calculateSavingsGoal(Number(target), Number(current), Number(monthly), Number(rate)),
    [target, current, monthly, rate]
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Savings Goal Calculator</CardTitle>
      </CardHeader>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <Input label="Target Amount (JMD)" type="number" value={target} onChange={(e) => setTarget(e.target.value)} min="0" />
          <Input label="Current Savings (JMD)" type="number" value={current} onChange={(e) => setCurrent(e.target.value)} min="0" />
          <Input label="Monthly Contribution (JMD)" type="number" value={monthly} onChange={(e) => setMonthly(e.target.value)} min="0" />
          <Input label="Annual Interest Rate (%)" type="number" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)} min="0" />
        </div>
        <div className="space-y-4">
          <motion.div className="p-4 bg-bg-light rounded-lg" animate={{ scale: [1, 1.02, 1] }} transition={{ duration: 0.3 }}>
            <p className="text-sm text-gray-600">Time to Reach Goal</p>
            <p className="font-serif text-2xl text-primary">
              {results.years} years, {results.months} months
            </p>
          </motion.div>
          <motion.div className="p-4 bg-bg-light rounded-lg" animate={{ scale: [1, 1.02, 1] }} transition={{ duration: 0.3 }}>
            <p className="text-sm text-gray-600">Total Contributed</p>
            <p className="font-serif text-2xl text-primary">{formatJMD(results.totalContributed)}</p>
          </motion.div>
          <motion.div className="p-4 bg-bg-light rounded-lg" animate={{ scale: [1, 1.02, 1] }} transition={{ duration: 0.3 }}>
            <p className="text-sm text-gray-600">Interest Earned</p>
            <p className="font-serif text-2xl text-secondary">{formatJMD(results.interestEarned)}</p>
          </motion.div>
        </div>
      </div>
      {results.growth.length > 1 && (
        <div className="mt-6">
          <h4 className="font-medium mb-3">Year-by-Year Growth</h4>
          <GrowthBar data={results.growth} />
        </div>
      )}
    </Card>
  );
}
