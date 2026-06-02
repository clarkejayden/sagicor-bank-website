import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatJMD } from '../../utils/formatCurrency';

export function BalanceLineChart({ data }) {
  if (!data.length) return null;

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="month" label={{ value: 'Month', position: 'insideBottom', offset: -5 }} />
        <YAxis tickFormatter={(v) => `J$${(v / 1000).toFixed(0)}k`} />
        <Tooltip formatter={(v) => formatJMD(v)} labelFormatter={(l) => `Month ${l}`} />
        <Line type="monotone" dataKey="balance" stroke="#007A8A" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
