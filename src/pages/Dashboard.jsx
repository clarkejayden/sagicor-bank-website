import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftRight, FileText, UserPlus, Download, Search, ArrowUpDown,
  Wallet, PiggyBank, TrendingUp, ChevronRight, ArrowUpRight, ArrowDownLeft,
} from 'lucide-react';
import { Sidebar } from '../components/layout/Sidebar';
import { Card, CardHeader, CardTitle } from '../components/ui/Card';
import { TableSkeleton } from '../components/ui/Skeleton';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SpendingPie } from '../components/charts/SpendingPie';
import { mockAccounts } from '../data/mockAccounts';
import { mockTransactions, spendingCategories } from '../data/mockTransactions';
import { mockTransfers } from '../data/mockTransfers';
import { mockPayees } from '../data/mockPayees';
import { formatJMD, formatDate, maskAccountNumber } from '../utils/formatCurrency';
import { useCountUp } from '../hooks/useCountUp';
import { useAuth } from '../context/AuthContext';

const checkingAccounts = mockAccounts.filter((a) => a.category === 'current');
const savingsAccounts = mockAccounts.filter((a) => a.category === 'savings');

function BalanceCard({ account, icon: Icon, accentClass }) {
  const animatedBalance = useCountUp(account.balance);

  return (
    <div className={`relative overflow-hidden rounded-xl border p-5 ${accentClass}`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Icon size={18} aria-hidden="true" />
            <p className="text-sm font-medium opacity-80">{account.type}</p>
          </div>
          <p className="font-serif text-3xl tracking-tight">{formatJMD(animatedBalance)}</p>
          <p className="text-xs opacity-70 mt-1">
            Acct {maskAccountNumber(account.accountNumber)} · Available {formatJMD(account.availableBalance)}
          </p>
        </div>
        <Link
          to="/accounts"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-black/5 transition-colors"
          aria-label={`View ${account.name} details`}
        >
          <ChevronRight size={20} />
        </Link>
      </div>
    </div>
  );
}

function TransferRow({ transfer }) {
  const destination = transfer.toPayee || transfer.toAccount || 'External';
  const isOutgoing = transfer.fromAccountId === 'chk-001' || transfer.fromAccountId === 'sav-001';

  return (
    <div className="flex items-center gap-4 py-3 border-b border-gray-50 last:border-0">
      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
        isOutgoing ? 'bg-red-50 text-red-600' : 'bg-green-50 text-secondary'
      }`}>
        {isOutgoing ? <ArrowUpRight size={18} aria-hidden="true" /> : <ArrowDownLeft size={18} aria-hidden="true" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">
          {transfer.fromAccount} → {destination}
        </p>
        <p className="text-xs text-gray-500 truncate">{transfer.reference}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-sm font-semibold">{formatJMD(transfer.amount)}</p>
        <p className="text-xs text-gray-400">{formatDate(transfer.date)}</p>
      </div>
      <Badge variant={transfer.status === 'Completed' ? 'success' : 'warning'}>
        {transfer.status}
      </Badge>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeAccount, setActiveAccount] = useState('all');
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');

  const totalDeposits = checkingAccounts.reduce((s, a) => s + a.balance, 0)
    + savingsAccounts.reduce((s, a) => s + a.balance, 0);
  const animatedTotal = useCountUp(totalDeposits);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const filteredTransactions = useMemo(() => {
    let data = [...mockTransactions];
    if (activeAccount !== 'all') {
      data = data.filter((t) => t.accountId === activeAccount);
    }
    if (search) {
      const q = search.toLowerCase();
      data = data.filter((t) => t.description.toLowerCase().includes(q));
    }
    data.sort((a, b) => {
      const av = a[sortField];
      const bv = b[sortField];
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return data;
  }, [search, sortField, sortDir, activeAccount]);

  const toggleSort = (field) => {
    if (sortField === field) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortField(field); setSortDir('asc'); }
  };

  const quickActions = [
    { label: 'Transfer Funds', icon: ArrowLeftRight, path: '/transfers' },
    { label: 'Pay Bills', icon: FileText, path: '/transfers' },
    { label: 'Add Payee', icon: UserPlus, path: '/transfers/payees' },
    { label: 'Download Statement', icon: Download, path: '/dashboard' },
  ];

  const accountTabs = [
    { id: 'all', label: 'All Accounts' },
    { id: 'chk-001', label: 'Chequing' },
    { id: 'sav-001', label: 'Savings' },
  ];

  const firstName = user.name.split(' ')[0];

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <Sidebar />
      <div className="flex-1 p-4 md:p-6 lg:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-2xl md:text-3xl">Welcome back, {firstName}</h1>
            <p className="text-gray-500 text-sm mt-1">Here&apos;s an overview of your accounts</p>
          </div>
          <Link to="/transfers">
            <Button variant="teal">
              <ArrowLeftRight size={18} className="mr-2" aria-hidden="true" />
              New Transfer
            </Button>
          </Link>
        </div>

        {/* Total balance summary */}
        <div className="bg-gradient-to-r from-primary to-teal-700 rounded-xl p-6 text-white">
          <div className="flex items-center gap-2 mb-1 opacity-90">
            <TrendingUp size={18} aria-hidden="true" />
            <span className="text-sm font-medium">Total Deposits</span>
          </div>
          <p className="font-serif text-4xl">{formatJMD(animatedTotal)}</p>
          <p className="text-sm opacity-80 mt-2">
            Chequing {formatJMD(checkingAccounts.reduce((s, a) => s + a.balance, 0))}
            {' · '}
            Savings {formatJMD(savingsAccounts.reduce((s, a) => s + a.balance, 0))}
          </p>
        </div>

        {/* Chequing & Savings balances */}
        <section aria-label="Account balances">
          <h2 className="text-lg font-semibold mb-4">Your Accounts</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {checkingAccounts.map((acc) => (
              <BalanceCard
                key={acc.id}
                account={acc}
                icon={Wallet}
                accentClass="bg-white border-gray-200 shadow-sm"
              />
            ))}
            {savingsAccounts.map((acc) => (
              <BalanceCard
                key={acc.id}
                account={acc}
                icon={PiggyBank}
                accentClass="bg-secondary/5 border-secondary/20 shadow-sm"
              />
            ))}
          </div>
        </section>

        {/* Quick actions */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {quickActions.map(({ label, icon: Icon, path }) => (
            <Link
              key={label}
              to={path}
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-shadow min-h-[44px]"
            >
              <Icon size={20} className="text-primary" aria-hidden="true" />
              <span className="text-sm font-medium">{label}</span>
            </Link>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Recent transfers */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Transfers</CardTitle>
                <Link to="/transfers" className="text-primary text-sm hover:underline min-h-[44px] flex items-center">
                  View all
                </Link>
              </div>
            </CardHeader>
            {loading ? (
              <TableSkeleton rows={4} cols={1} />
            ) : (
              <div>
                {mockTransfers.slice(0, 5).map((trf) => (
                  <TransferRow key={trf.id} transfer={trf} />
                ))}
              </div>
            )}
          </Card>

          {/* Recent transactions */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <CardTitle>Recent Activity</CardTitle>
                  <div className="relative">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                    <input
                      type="search"
                      placeholder="Search..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="input-field pl-10 text-sm w-full sm:w-48"
                      aria-label="Search transactions"
                    />
                  </div>
                </div>
                <div className="flex gap-1" role="tablist" aria-label="Filter by account">
                  {accountTabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeAccount === tab.id}
                      onClick={() => setActiveAccount(tab.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium min-h-[36px] transition-colors ${
                        activeAccount === tab.id
                          ? 'bg-primary text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </CardHeader>
            {loading ? (
              <TableSkeleton rows={5} cols={4} />
            ) : (
              <div className="table-scroll">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-gray-500">
                      {['date', 'description', 'amount', 'balance'].map((col) => (
                        <th key={col} className="py-3 px-2 font-medium">
                          <button
                            type="button"
                            onClick={() => toggleSort(col)}
                            className="flex items-center gap-1 hover:text-primary capitalize min-h-[44px]"
                          >
                            {col === 'amount' ? 'Amount' : col}
                            <ArrowUpDown size={14} />
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransactions.map((tx) => (
                      <tr key={tx.id} className="border-b border-gray-50 hover:bg-gray-50">
                        <td className="py-3 px-2 sticky left-0 bg-white whitespace-nowrap">{formatDate(tx.date)}</td>
                        <td className="py-3 px-2">
                          <span>{tx.description}</span>
                          <span className="block text-xs text-gray-400">
                            {tx.accountId === 'chk-001' ? 'Chequing' : 'Savings'}
                          </span>
                        </td>
                        <td className={`py-3 px-2 font-medium whitespace-nowrap ${tx.type === 'credit' ? 'text-secondary' : 'text-red-600'}`}>
                          {tx.type === 'credit' ? '+' : '-'}{formatJMD(tx.amount)}
                        </td>
                        <td className="py-3 px-2 whitespace-nowrap">{formatJMD(tx.balance)}</td>
                      </tr>
                    ))}
                    {filteredTransactions.length === 0 && (
                      <tr>
                        <td colSpan={4} className="py-8 text-center text-gray-500">No transactions found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader><CardTitle>Spending by Category</CardTitle></CardHeader>
            <SpendingPie data={spendingCategories} />
          </Card>

          <Card>
            <CardHeader><CardTitle>Messages</CardTitle></CardHeader>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-bg-light rounded-lg">
                <span className="text-sm">Unread Messages</span>
                <Badge variant="neutral">0</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-bg-light rounded-lg">
                <span className="text-sm">Pending Authorization</span>
                <Badge variant="warning">1</Badge>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader><CardTitle>Saved Payees</CardTitle></CardHeader>
            <ul className="space-y-2">
              {mockPayees.filter((p) => p.active).map((payee) => (
                <li key={payee.id} className="flex items-center justify-between p-3 bg-bg-light rounded-lg">
                  <div>
                    <span className="text-sm font-medium">{payee.name}</span>
                    <span className="block text-xs text-gray-400">{payee.phone}</span>
                  </div>
                  <Link to="/transfers/payees" className="text-primary text-xs hover:underline min-h-[44px] flex items-center">
                    Edit
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
