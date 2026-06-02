export const mockTransactions = [
  { id: 1, accountId: 'chk-001', date: '2026-05-28', description: 'Salary Deposit - ACME Corp', type: 'credit', amount: 185000.0, balance: 45230.0 },
  { id: 2, accountId: 'chk-001', date: '2026-05-27', description: 'JPS Co. - Electricity Bill', type: 'debit', amount: 8500.0, balance: 36730.0 },
  { id: 3, accountId: 'chk-001', date: '2026-05-26', description: 'Transfer to Savings', type: 'debit', amount: 25000.0, balance: 45230.0 },
  { id: 4, accountId: 'chk-001', date: '2026-05-25', description: 'MegaMart Supermarket', type: 'debit', amount: 12450.0, balance: 70230.0 },
  { id: 5, accountId: 'chk-001', date: '2026-05-24', description: 'Digicel Mobile Top-Up', type: 'debit', amount: 2500.0, balance: 82680.0 },
  { id: 6, accountId: 'chk-001', date: '2026-05-23', description: 'ATM Withdrawal - Half Way Tree', type: 'debit', amount: 10000.0, balance: 85180.0 },
  { id: 7, accountId: 'sav-001', date: '2026-05-22', description: 'Interest Credit', type: 'credit', amount: 3200.0, balance: 120000.0 },
  { id: 8, accountId: 'chk-001', date: '2026-05-21', description: 'Netflix Subscription', type: 'debit', amount: 1800.0, balance: 95180.0 },
  { id: 9, accountId: 'sav-001', date: '2026-05-20', description: 'Transfer from Checking', type: 'credit', amount: 25000.0, balance: 116800.0 },
  { id: 10, accountId: 'sav-001', date: '2026-05-15', description: 'Transfer from Checking', type: 'credit', amount: 50000.0, balance: 91800.0 },
];

export const spendingCategories = [
  { name: 'Food', value: 35, color: '#007A8A' },
  { name: 'Transport', value: 20, color: '#4CAF50' },
  { name: 'Utilities', value: 18, color: '#F5A623' },
  { name: 'Entertainment', value: 12, color: '#1A2B3C' },
  { name: 'Savings', value: 15, color: '#5CACE2' },
];
