export const accountData = {
  totalBalance: 48750.32,
  availableBalance: 45230.18,
  pendingBalance: 3520.14,
  monthlyIncome: 12450.00,
  monthlyExpenses: 8320.45,
  savingsRate: 33.2,
};

export const recentTransactions = [
  { id: 't1', name: 'Spotify Premium', category: 'Entertainment', amount: -14.99, date: '2026-06-01', status: 'completed', icon: 'spotify', type: 'expense' },
  { id: 't2', name: 'Salary Deposit', category: 'Income', amount: 5200.00, date: '2026-06-01', status: 'completed', icon: 'salary', type: 'income' },
  { id: 't3', name: 'Amazon Purchase', category: 'Shopping', amount: -89.99, date: '2026-05-31', status: 'completed', icon: 'amazon', type: 'expense' },
  { id: 't4', name: 'Uber Ride', category: 'Transport', amount: -23.50, date: '2026-05-31', status: 'completed', icon: 'uber', type: 'expense' },
  { id: 't5', name: 'Freelance Payment', category: 'Income', amount: 1500.00, date: '2026-05-30', status: 'pending', icon: 'freelance', type: 'income' },
  { id: 't6', name: 'Netflix', category: 'Entertainment', amount: -15.99, date: '2026-05-30', status: 'completed', icon: 'netflix', type: 'expense' },
  { id: 't7', name: 'Grocery Store', category: 'Food', amount: -67.84, date: '2026-05-29', status: 'completed', icon: 'grocery', type: 'expense' },
  { id: 't8', name: 'Transfer from John', category: 'Transfer', amount: 250.00, date: '2026-05-29', status: 'completed', icon: 'transfer', type: 'income' },
  { id: 't9', name: 'Electric Bill', category: 'Utilities', amount: -142.30, date: '2026-05-28', status: 'completed', icon: 'utility', type: 'expense' },
  { id: 't10', name: 'Restaurant', category: 'Food', amount: -45.60, date: '2026-05-28', status: 'failed', icon: 'restaurant', type: 'expense' },
  { id: 't11', name: 'Gym Membership', category: 'Health', amount: -49.99, date: '2026-05-27', status: 'completed', icon: 'gym', type: 'expense' },
  { id: 't12', name: 'Investment Return', category: 'Income', amount: 320.50, date: '2026-05-27', status: 'completed', icon: 'investment', type: 'income' },
  { id: 't13', name: 'Phone Bill', category: 'Utilities', amount: -85.00, date: '2026-05-26', status: 'completed', icon: 'phone', type: 'expense' },
  { id: 't14', name: 'Coffee Shop', category: 'Food', amount: -12.50, date: '2026-05-26', status: 'completed', icon: 'coffee', type: 'expense' },
  { id: 't15', name: 'Rent Payment', category: 'Rent', amount: -1800.00, date: '2026-05-25', status: 'completed', icon: 'rent', type: 'expense' },
];

export const monthlyChartData = [
  { month: 'Jan', income: 8400, expenses: 6200 },
  { month: 'Feb', income: 9100, expenses: 7100 },
  { month: 'Mar', income: 8800, expenses: 6800 },
  { month: 'Apr', income: 10200, expenses: 7500 },
  { month: 'May', income: 11500, expenses: 8100 },
  { month: 'Jun', income: 12450, expenses: 8320 },
];

export const categoryBreakdown = [
  { name: 'Food', value: 1250, color: '#f59e0b' },
  { name: 'Rent', value: 1800, color: '#3b82f6' },
  { name: 'Transport', value: 450, color: '#8b5cf6' },
  { name: 'Entertainment', value: 380, color: '#ec4899' },
  { name: 'Utilities', value: 520, color: '#06b6d4' },
  { name: 'Shopping', value: 890, color: '#f97316' },
  { name: 'Health', value: 250, color: '#22c55e' },
  { name: 'Other', value: 780, color: '#6b7280' },
];

export const weeklySpendingData = [
  { day: 'Mon', amount: 145 },
  { day: 'Tue', amount: 230 },
  { day: 'Wed', amount: 89 },
  { day: 'Thu', amount: 312 },
  { day: 'Fri', amount: 478 },
  { day: 'Sat', amount: 256 },
  { day: 'Sun', amount: 167 },
];

export const budgetCategories = [
  { name: 'Food & Dining', allocated: 800, spent: 650, icon: '🍽️' },
  { name: 'Rent & Housing', allocated: 2000, spent: 1800, icon: '🏠' },
  { name: 'Transportation', allocated: 400, spent: 380, icon: '🚗' },
  { name: 'Entertainment', allocated: 300, spent: 420, icon: '🎬' },
  { name: 'Shopping', allocated: 500, spent: 350, icon: '🛍️' },
  { name: 'Utilities', allocated: 350, spent: 280, icon: '⚡' },
  { name: 'Health & Fitness', allocated: 200, spent: 120, icon: '🏋️' },
  { name: 'Savings', allocated: 1500, spent: 1500, icon: '💰' },
];

export const cardsData = [
  {
    id: 'c1',
    type: 'Visa',
    name: 'Victor Meme',
    number: '4532 •••• •••• 7891',
    expiry: '09/28',
    balance: 12450.32,
    color: 'from-blue-600 to-blue-800',
    frozen: false,
    limit: 15000,
    spent: 8240,
  },
  {
    id: 'c2',
    type: 'Mastercard',
    name: 'Victor Meme',
    number: '5412 •••• •••• 3456',
    expiry: '03/27',
    balance: 8320.50,
    color: 'from-purple-600 to-indigo-800',
    frozen: false,
    limit: 10000,
    spent: 4560,
  },
  {
    id: 'c3',
    type: 'Visa',
    name: 'Victor Meme',
    number: '4916 •••• •••• 2048',
    expiry: '12/29',
    balance: 3200.00,
    color: 'from-emerald-600 to-teal-800',
    frozen: true,
    limit: 5000,
    spent: 1200,
  },
];

export const notificationsData = [
  { id: 'n1', type: 'transaction', title: 'Payment Received', message: 'You received KSh 5,200.00 from Salary Deposit', time: '2 min ago', read: false },
  { id: 'n2', type: 'security', title: 'New Login Detected', message: 'A new login was detected from Chrome on macOS', time: '15 min ago', read: false },
  { id: 'n3', type: 'budget', title: 'Budget Alert', message: 'You\'ve exceeded your Entertainment budget by KSh 120', time: '1 hour ago', read: false },
  { id: 'n4', type: 'system', title: 'System Update', message: 'New features are available. Check what\'s new!', time: '3 hours ago', read: true },
  { id: 'n5', type: 'transaction', title: 'Transfer Completed', message: 'Your transfer of KSh 250.00 to John was successful', time: '5 hours ago', read: true },
  { id: 'n6', type: 'security', title: 'Password Changed', message: 'Your password was successfully updated', time: '1 day ago', read: true },
  { id: 'n7', type: 'budget', title: 'Monthly Report', message: 'Your May spending report is ready to view', time: '2 days ago', read: true },
  { id: 'n8', type: 'transaction', title: 'Payment Failed', message: 'Restaurant payment of KSh 45.60 failed', time: '3 days ago', read: true },
];

export const recentRecipients = [
  { id: 'r1', name: 'John Smith', avatar: 'JS', email: 'john@email.com' },
  { id: 'r2', name: 'Sarah Chen', avatar: 'SC', email: 'sarah@email.com' },
  { id: 'r3', name: 'Mike Johnson', avatar: 'MJ', email: 'mike@email.com' },
  { id: 'r4', name: 'Emma Wilson', avatar: 'EW', email: 'emma@email.com' },
  { id: 'r5', name: 'Alex Brown', avatar: 'AB', email: 'alex@email.com' },
];

export const cashFlowData = [
  { month: 'Jan', inflow: 8400, outflow: 6200, net: 2200 },
  { month: 'Feb', inflow: 9100, outflow: 7100, net: 2000 },
  { month: 'Mar', inflow: 8800, outflow: 6800, net: 2000 },
  { month: 'Apr', inflow: 10200, outflow: 7500, net: 2700 },
  { month: 'May', inflow: 11500, outflow: 8100, net: 3400 },
  { month: 'Jun', inflow: 12450, outflow: 8320, net: 4130 },
];