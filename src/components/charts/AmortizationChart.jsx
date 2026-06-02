import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatJMD } from '../../utils/formatCurrency';

export function AmortizationChart({ data }) {
  if (!data.length) return null;

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="month" label={{ value: 'Month', position: 'insideBottom', offset: -5 }} />
        <YAxis tickFormatter={(v) => `J$${(v / 1000).toFixed(0)}k`} />
        <Tooltip formatter={(v) => formatJMD(v)} labelFormatter={(l) => `Month ${l}`} />
        <Area type="monotone" dataKey="balance" stroke="#007A8A" fill="#007A8A" fillOpacity={0.2} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
