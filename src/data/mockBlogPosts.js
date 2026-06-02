export const mockBlogPosts = [
  {
    slug: 'smart-saving-strategies-2026',
    title: 'Smart Saving Strategies for 2026',
    excerpt: 'Discover practical ways to grow your savings in Jamaica\'s evolving economic landscape.',
    category: 'Savings',
    author: 'Marcia Thompson',
    date: '2026-05-15',
    readingTime: 5,
    image: 'https://picsum.photos/seed/savings/600/400',
    content: [
      'Building a robust savings habit is one of the most powerful financial decisions you can make. In Jamaica\'s dynamic economy, having a financial cushion provides peace of mind and opens doors to opportunities.',
      'Start by setting a clear savings goal — whether it\'s an emergency fund covering three to six months of expenses, a down payment on a home, or funding your children\'s education. Break your goal into manageable monthly targets.',
      'Take advantage of high-yield savings accounts and certificates of deposit offered by Sagicor Bank. Our competitive rates help your money work harder while keeping it secure and accessible when you need it.',
      'Automate your savings by setting up standing orders from your current account. Even small, consistent contributions compound significantly over time. Review your progress quarterly and adjust as your income grows.',
    ],
  },
  {
    slug: 'understanding-mortgage-rates',
    title: 'Understanding Mortgage Rates in Jamaica',
    excerpt: 'A comprehensive guide to fixed vs. variable rates and how to choose the right mortgage.',
    category: 'Mortgages',
    author: 'David Clarke',
    date: '2026-05-10',
    readingTime: 7,
    image: 'https://picsum.photos/seed/mortgage/600/400',
    content: [
      'Choosing the right mortgage is one of the biggest financial decisions you\'ll make. Understanding how interest rates work is essential to making an informed choice.',
      'Fixed-rate mortgages offer stability — your monthly payment stays the same for the entire term. This is ideal if you prefer predictable budgeting and plan to stay in your home long-term.',
      'Variable-rate mortgages typically start with lower rates but can fluctuate based on market conditions. They may suit borrowers who expect rates to decrease or plan to pay off their mortgage quickly.',
      'At Sagicor Bank, our mortgage specialists work with you to find the best option for your situation. Use our online mortgage calculator to estimate payments and explore different scenarios before applying.',
    ],
  },
  {
    slug: 'protecting-yourself-from-fraud',
    title: 'Protecting Yourself from Online Banking Fraud',
    excerpt: 'Essential security tips every Jamaican banking customer should know.',
    category: 'Security',
    author: 'Lisa Grant',
    date: '2026-05-05',
    readingTime: 4,
    image: 'https://picsum.photos/seed/security/600/400',
    content: [
      'Online banking offers convenience, but it also requires vigilance. Fraudsters are constantly developing new tactics to steal personal and financial information.',
      'Never share your password, PIN, or one-time verification codes with anyone — including people claiming to be bank employees. Sagicor Bank will never ask for these credentials via phone, email, or text.',
      'Be wary of unsolicited messages containing links. Phishing emails often mimic legitimate institutions. Always type our website address directly into your browser rather than clicking email links.',
      'Enable transaction alerts and review your account activity regularly. Report any suspicious activity immediately by calling our 24/7 fraud hotline at 888-SAGICOR (724-4267).',
    ],
  },
  {
    slug: 'investment-basics-for-beginners',
    title: 'Investment Basics for Beginners',
    excerpt: 'Start your investment journey with confidence using these foundational principles.',
    category: 'Investments',
    author: 'Robert Singh',
    date: '2026-04-28',
    readingTime: 6,
    image: 'https://picsum.photos/seed/invest/600/400',
    content: [
      'Investing can seem intimidating, but everyone starts somewhere. The key is to begin with a solid understanding of basic principles and a clear financial plan.',
      'Before investing, ensure you have an emergency fund and manageable debt levels. Your investment timeline and risk tolerance should guide your strategy — younger investors can typically afford more risk.',
      'Diversification is crucial. Spread your investments across different asset classes to reduce risk. Sagicor Bank offers a range of investment products tailored to various risk profiles and goals.',
      'Regular investing, even in small amounts, harnesses the power of compound growth. Consult with our financial advisors to create a personalized investment plan aligned with your long-term objectives.',
    ],
  },
  {
    slug: 'business-banking-essentials',
    title: 'Business Banking Essentials for SMEs',
    excerpt: 'Key banking services every small business owner in Jamaica should leverage.',
    category: 'Business',
    author: 'Karen Williams',
    date: '2026-04-20',
    readingTime: 5,
    image: 'https://picsum.photos/seed/business/600/400',
    content: [
      'Running a successful small business requires more than a great product — it demands smart financial management. The right banking partner can make all the difference.',
      'Separate your personal and business finances from day one. A dedicated business account simplifies accounting, tax preparation, and gives your company a professional image.',
      'Leverage digital banking tools for efficient cash flow management. Online bill payments, payroll services, and merchant solutions save time and reduce errors.',
      'Sagicor Bank\'s business banking team understands the unique challenges facing Jamaican SMEs. From startup accounts to growth financing, we\'re here to support your entrepreneurial journey.',
    ],
  },
  {
    slug: 'planning-for-retirement',
    title: 'Planning for Retirement in the Caribbean',
    excerpt: 'How to build a retirement nest egg that supports the lifestyle you envision.',
    category: 'Retirement',
    author: 'Marcia Thompson',
    date: '2026-04-12',
    readingTime: 8,
    image: 'https://picsum.photos/seed/retire/600/400',
    content: [
      'Retirement planning is a marathon, not a sprint. The earlier you start, the more comfortable your golden years will be — but it\'s never too late to begin.',
      'Estimate your retirement needs by considering your desired lifestyle, healthcare costs, and inflation. Many financial advisors suggest aiming for 70-80% of your pre-retirement income.',
      'Take full advantage of employer pension plans and personal retirement accounts. Tax-advantaged savings vehicles can significantly boost your long-term returns.',
      'Regularly review and adjust your retirement plan as your circumstances change. Sagicor Bank offers retirement planning consultations to help you stay on track toward your goals.',
    ],
  },
];

export function getBlogPost(slug) {
  return mockBlogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug, limit = 3) {
  return mockBlogPosts.filter((p) => p.slug !== slug).slice(0, limit);
}
