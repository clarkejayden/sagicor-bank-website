export function formatJMD(amount) {
  const num = Number(amount);
  if (Number.isNaN(num)) return 'J$0.00';
  return `J$${num.toLocaleString('en-JM', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-JM', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function maskAccountNumber(num) {
  const str = String(num);
  if (str.length <= 4) return str;
  return `****${str.slice(-4)}`;
}

export function calculateMortgage(homePrice, downPayment, rate, years) {
  const principal = homePrice - downPayment;
  if (principal <= 0 || years <= 0) {
    return { monthlyPayment: 0, totalInterest: 0, totalCost: homePrice, schedule: [] };
  }
  const monthlyRate = rate / 100 / 12;
  const numPayments = years * 12;
  let monthlyPayment;
  if (monthlyRate === 0) {
    monthlyPayment = principal / numPayments;
  } else {
    monthlyPayment =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
      (Math.pow(1 + monthlyRate, numPayments) - 1);
  }
  const totalCost = monthlyPayment * numPayments + downPayment;
  const totalInterest = monthlyPayment * numPayments - principal;

  const schedule = [];
  let balance = principal;
  for (let i = 1; i <= numPayments; i++) {
    const interest = balance * monthlyRate;
    const principalPaid = monthlyPayment - interest;
    balance = Math.max(0, balance - principalPaid);
    if (i % 12 === 0 || i === numPayments) {
      schedule.push({ month: i, balance: Math.round(balance), payment: Math.round(monthlyPayment) });
    }
  }

  return {
    monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalCost: Math.round(totalCost * 100) / 100,
    schedule,
  };
}

export function calculateSavingsGoal(target, current, monthly, rate) {
  if (current >= target) {
    return { years: 0, months: 0, totalContributed: 0, interestEarned: 0, growth: [] };
  }
  const monthlyRate = rate / 100 / 12;
  let balance = current;
  let months = 0;
  const maxMonths = 600;
  const growth = [{ year: 0, balance: current }];

  while (balance < target && months < maxMonths) {
    balance = balance * (1 + monthlyRate) + monthly;
    months++;
    if (months % 12 === 0) {
      growth.push({ year: months / 12, balance: Math.round(balance) });
    }
  }

  const totalContributed = current + monthly * months;
  const interestEarned = balance - totalContributed;

  return {
    years: Math.floor(months / 12),
    months: months % 12,
    totalContributed: Math.round(totalContributed * 100) / 100,
    interestEarned: Math.round(interestEarned * 100) / 100,
    growth,
  };
}

export function calculateLoanRepayment(amount, rate, termMonths) {
  if (amount <= 0 || termMonths <= 0) {
    return { monthlyPayment: 0, totalInterest: 0, payoffDate: new Date(), schedule: [] };
  }
  const monthlyRate = rate / 100 / 12;
  let monthlyPayment;
  if (monthlyRate === 0) {
    monthlyPayment = amount / termMonths;
  } else {
    monthlyPayment =
      (amount * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) /
      (Math.pow(1 + monthlyRate, termMonths) - 1);
  }
  const totalInterest = monthlyPayment * termMonths - amount;
  const payoffDate = new Date();
  payoffDate.setMonth(payoffDate.getMonth() + termMonths);

  const schedule = [];
  let balance = amount;
  for (let i = 1; i <= termMonths; i++) {
    const interest = balance * monthlyRate;
    const principalPaid = monthlyPayment - interest;
    balance = Math.max(0, balance - principalPaid);
    if (i % 3 === 0 || i === termMonths) {
      schedule.push({ month: i, balance: Math.round(balance) });
    }
  }

  return {
    monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    payoffDate,
    schedule,
  };
}

