import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, ArrowUpDown } from 'lucide-react';
import { Sidebar } from '../components/layout/Sidebar';
import { Button } from '../components/ui/Button';
import { accountSections } from '../data/mockAccounts';
import { formatJMD, maskAccountNumber } from '../utils/formatCurrency';

function AccountTable({ accounts }) {
  const [sortField, setSortField] = useState('name');
  const [sortDir, setSortDir] = useState('asc');

  if (!accounts.length) {
    return (
      <div className="py-8 text-center text-gray-500">
        <p>No records found.</p>
        <div className="flex items-center justify-center gap-2 mt-4 text-sm">
          <button type="button" className="px-3 py-1 border rounded min-h-[44px]" disabled aria-label="Previous page">‹</button>
          <span>Page 1 of 1</span>
          <button type="button" className="px-3 py-1 border rounded min-h-[44px]" disabled aria-label="Next page">›</button>
        </div>
      </div>
    );
  }

  const sorted = [...accounts].sort((a, b) => {
    const av = a[sortField];
    const bv = b[sortField];
    if (av < bv) return sortDir === 'asc' ? -1 : 1;
    if (av > bv) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  const toggleSort = (field) => {
    if (sortField === field) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortField(field); setSortDir('asc'); }
  };

  return (
    <div className="table-scroll">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-left text-gray-500 bg-gray-50">
            {[
              { key: 'name', label: 'Account' },
              { key: 'accountNumber', label: 'Account Number' },
              { key: 'balance', label: 'Balance' },
              { key: 'availableBalance', label: 'Available' },
              { key: 'status', label: 'Status' },
            ].map(({ key, label }) => (
              <th key={key} className="py-3 px-3 font-medium">
                <button type="button" onClick={() => toggleSort(key)} className="flex items-center gap-1 hover:text-primary min-h-[44px]">
                  {label} <ArrowUpDown size={14} />
                </button>
              </th>
            ))}
            <th className="py-3 px-3 font-medium">Quick Link</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((acc) => (
            <tr key={acc.id} className="border-b hover:bg-gray-50">
              <td className="py-3 px-3 sticky left-0 bg-white font-medium">{acc.name}</td>
              <td className="py-3 px-3">{maskAccountNumber(acc.accountNumber)}</td>
              <td className="py-3 px-3">{formatJMD(acc.balance)}</td>
              <td className="py-3 px-3">{formatJMD(acc.availableBalance)}</td>
              <td className="py-3 px-3">
                <span className="inline-flex px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700">{acc.status}</span>
              </td>
              <td className="py-3 px-3">
                <Link to="/transfers" className="text-primary text-sm hover:underline min-h-[44px] inline-flex items-center">Transfer</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Accounts() {
  const [expanded, setExpanded] = useState({ current: true });

  const toggle = (id) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <Sidebar />
      <div className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h1 className="font-serif text-2xl md:text-3xl">Account Overview</h1>
          <Link to="/services/open-account">
            <Button variant="teal">Open New Account</Button>
          </Link>
        </div>

        <div className="space-y-3">
          {accountSections.map((section) => {
            const isOpen = expanded[section.id];
            return (
              <div key={section.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggle(section.id)}
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50 min-h-[44px]"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-neutral-dark">{section.title}</span>
                  {isOpen ? <Minus size={20} className="text-primary" /> : <Plus size={20} className="text-primary" />}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 border-t">
                    <AccountTable accounts={section.accounts} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
