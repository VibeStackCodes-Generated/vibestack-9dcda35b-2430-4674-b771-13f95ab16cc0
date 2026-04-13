import { useState, useCallback, useMemo } from 'react';
import { Transaction, loadTransactions, saveTransactions } from '@/lib/finance-data';

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>(loadTransactions);

  const addTransaction = useCallback((tx: Omit<Transaction, 'id'>) => {
    const newTx: Transaction = {
      ...tx,
      id: Math.random().toString(36).substring(2, 15) + Date.now().toString(36),
    };
    setTransactions(prev => {
      const updated = [newTx, ...prev];
      saveTransactions(updated);
      return updated;
    });
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => {
      const updated = prev.filter(t => t.id !== id);
      saveTransactions(updated);
      return updated;
    });
  }, []);

  const totals = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const balance = totalIncome - totalExpenses;
    return { totalIncome, totalExpenses, balance };
  }, [transactions]);

  const monthlyData = useMemo(() => {
    const months: Record<string, { income: number; expenses: number }> = {};
    transactions.forEach(t => {
      const monthKey = t.date.substring(0, 7);
      if (!months[monthKey]) months[monthKey] = { income: 0, expenses: 0 };
      if (t.type === 'income') months[monthKey].income += t.amount;
      else months[monthKey].expenses += t.amount;
    });
    return Object.entries(months)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, data]) => {
        const date = new Date(month + '-01T00:00:00');
        return {
          month: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
          income: Math.round(data.income * 100) / 100,
          expenses: Math.round(data.expenses * 100) / 100,
        };
      });
  }, [transactions]);

  const categoryBreakdown = useMemo(() => {
    const cats: Record<string, number> = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        cats[t.category] = (cats[t.category] || 0) + t.amount;
      });
    return Object.entries(cats)
      .sort(([, a], [, b]) => b - a)
      .map(([category, amount]) => ({ category, amount: Math.round(amount * 100) / 100 }));
  }, [transactions]);

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    totals,
    monthlyData,
    categoryBreakdown,
  };
}
