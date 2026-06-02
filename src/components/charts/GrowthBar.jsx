import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatJMD } from '../../utils/formatCurrency';

export function GrowthBar({ data }) {
  if (!data.length) return null;

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="year" label={{ value: 'Year', position: 'insideBottom', offset: -5 }} />
        <YAxis tickFormatter={(v) => `J$${(v / 1000).toFixed(0)}k`} />
        <Tooltip formatter={(v) => formatJMD(v)} labelFormatter={(l) => `Year ${l}`} />
        <Bar dataKey="balance" fill="#4CAF50" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
