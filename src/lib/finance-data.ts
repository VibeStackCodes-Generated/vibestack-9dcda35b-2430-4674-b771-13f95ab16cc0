export type TransactionCategory =
  | 'salary'
  | 'freelance'
  | 'investment'
  | 'food'
  | 'rent'
  | 'utilities'
  | 'entertainment'
  | 'transport'
  | 'shopping'
  | 'health'
  | 'education'
  | 'other';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string;
}

export const CATEGORY_CONFIG: Record<TransactionCategory, { label: string; icon: string; color: string; type: TransactionType }> = {
  salary: { label: 'Salary', icon: '💰', color: 'hsl(142 71% 45%)', type: 'income' },
  freelance: { label: 'Freelance', icon: '💻', color: 'hsl(162 63% 41%)', type: 'income' },
  investment: { label: 'Investment', icon: '📈', color: 'hsl(192 91% 36%)', type: 'income' },
  food: { label: 'Food & Dining', icon: '🍔', color: 'hsl(38 92% 50%)', type: 'expense' },
  rent: { label: 'Rent', icon: '🏠', color: 'hsl(0 84% 60%)', type: 'expense' },
  utilities: { label: 'Utilities', icon: '⚡', color: 'hsl(262 83% 58%)', type: 'expense' },
  entertainment: { label: 'Entertainment', icon: '🎬', color: 'hsl(330 81% 60%)', type: 'expense' },
  transport: { label: 'Transport', icon: '🚗', color: 'hsl(200 98% 39%)', type: 'expense' },
  shopping: { label: 'Shopping', icon: '🛍️', color: 'hsl(280 67% 51%)', type: 'expense' },
  health: { label: 'Health', icon: '🏥', color: 'hsl(350 89% 60%)', type: 'expense' },
  education: { label: 'Education', icon: '📚', color: 'hsl(217 91% 50%)', type: 'expense' },
  other: { label: 'Other', icon: '📋', color: 'hsl(220 9% 46%)', type: 'expense' },
};

export const INCOME_CATEGORIES: TransactionCategory[] = ['salary', 'freelance', 'investment'];
export const EXPENSE_CATEGORIES: TransactionCategory[] = ['food', 'rent', 'utilities', 'entertainment', 'transport', 'shopping', 'health', 'education', 'other'];

function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
}

const SEED_TRANSACTIONS: Transaction[] = [
  { id: generateId(), description: 'Monthly Salary', amount: 5200, type: 'income', category: 'salary', date: '2026-04-01' },
  { id: generateId(), description: 'Freelance Web Project', amount: 1500, type: 'income', category: 'freelance', date: '2026-04-05' },
  { id: generateId(), description: 'Apartment Rent', amount: 1400, type: 'expense', category: 'rent', date: '2026-04-01' },
  { id: generateId(), description: 'Grocery Store', amount: 87.50, type: 'expense', category: 'food', date: '2026-04-02' },
  { id: generateId(), description: 'Electric Bill', amount: 142, type: 'expense', category: 'utilities', date: '2026-04-03' },
  { id: generateId(), description: 'Netflix & Spotify', amount: 28.99, type: 'expense', category: 'entertainment', date: '2026-04-04' },
  { id: generateId(), description: 'Gas Station', amount: 55, type: 'expense', category: 'transport', date: '2026-04-06' },
  { id: generateId(), description: 'New Running Shoes', amount: 129.99, type: 'expense', category: 'shopping', date: '2026-04-07' },
  { id: generateId(), description: 'Dinner at Olive Garden', amount: 64.30, type: 'expense', category: 'food', date: '2026-04-08' },
  { id: generateId(), description: 'Gym Membership', amount: 49.99, type: 'expense', category: 'health', date: '2026-04-09' },
  { id: generateId(), description: 'Online Course — React', amount: 29.99, type: 'expense', category: 'education', date: '2026-04-10' },
  { id: generateId(), description: 'Dividend Income', amount: 320, type: 'income', category: 'investment', date: '2026-04-11' },
  { id: generateId(), description: 'Uber Rides', amount: 38.50, type: 'expense', category: 'transport', date: '2026-04-12' },
  { id: generateId(), description: 'Coffee & Snacks', amount: 22.40, type: 'expense', category: 'food', date: '2026-04-13' },
  // March data
  { id: generateId(), description: 'Monthly Salary', amount: 5200, type: 'income', category: 'salary', date: '2026-03-01' },
  { id: generateId(), description: 'Apartment Rent', amount: 1400, type: 'expense', category: 'rent', date: '2026-03-01' },
  { id: generateId(), description: 'Groceries', amount: 340, type: 'expense', category: 'food', date: '2026-03-05' },
  { id: generateId(), description: 'Internet Bill', amount: 79.99, type: 'expense', category: 'utilities', date: '2026-03-07' },
  { id: generateId(), description: 'Movie Tickets', amount: 32, type: 'expense', category: 'entertainment', date: '2026-03-10' },
  { id: generateId(), description: 'Freelance Logo Design', amount: 800, type: 'income', category: 'freelance', date: '2026-03-15' },
  { id: generateId(), description: 'Car Insurance', amount: 185, type: 'expense', category: 'transport', date: '2026-03-18' },
  { id: generateId(), description: 'Doctor Visit', amount: 120, type: 'expense', category: 'health', date: '2026-03-20' },
  // February data
  { id: generateId(), description: 'Monthly Salary', amount: 5200, type: 'income', category: 'salary', date: '2026-02-01' },
  { id: generateId(), description: 'Apartment Rent', amount: 1400, type: 'expense', category: 'rent', date: '2026-02-01' },
  { id: generateId(), description: 'Groceries', amount: 290, type: 'expense', category: 'food', date: '2026-02-04' },
  { id: generateId(), description: 'Heating Bill', amount: 210, type: 'expense', category: 'utilities', date: '2026-02-06' },
  { id: generateId(), description: 'Concert Tickets', amount: 95, type: 'expense', category: 'entertainment', date: '2026-02-14' },
  { id: generateId(), description: 'Investment Return', amount: 450, type: 'income', category: 'investment', date: '2026-02-20' },
  { id: generateId(), description: 'New Jacket', amount: 159, type: 'expense', category: 'shopping', date: '2026-02-22' },
  // January data
  { id: generateId(), description: 'Monthly Salary', amount: 5200, type: 'income', category: 'salary', date: '2026-01-01' },
  { id: generateId(), description: 'Apartment Rent', amount: 1400, type: 'expense', category: 'rent', date: '2026-01-01' },
  { id: generateId(), description: 'Groceries', amount: 310, type: 'expense', category: 'food', date: '2026-01-06' },
  { id: generateId(), description: 'Water & Electric', amount: 175, type: 'expense', category: 'utilities', date: '2026-01-10' },
  { id: generateId(), description: 'Freelance Consulting', amount: 2000, type: 'income', category: 'freelance', date: '2026-01-15' },
  { id: generateId(), description: 'Gym Membership', amount: 49.99, type: 'expense', category: 'health', date: '2026-01-20' },
];

const STORAGE_KEY = 'fintrack-transactions';

export function loadTransactions(): Transaction[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load transactions', e);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_TRANSACTIONS));
  return SEED_TRANSACTIONS;
}

export function saveTransactions(transactions: Transaction[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
