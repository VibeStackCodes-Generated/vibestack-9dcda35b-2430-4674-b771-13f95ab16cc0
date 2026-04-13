import { SummaryCards } from '@/components/SummaryCards';
import { MonthlyChart } from '@/components/MonthlyChart';
import { CategoryBreakdown } from '@/components/CategoryBreakdown';
import { TransactionList } from '@/components/TransactionList';
import { AddTransactionForm } from '@/components/AddTransactionForm';
import { useTransactions } from '@/hooks/useTransactions';
import { motion } from 'framer-motion';
import { Wallet } from 'lucide-react';

export default function Index() {
  const {
    transactions,
    addTransaction,
    deleteTransaction,
    totals,
    monthlyData,
    categoryBreakdown,
  } = useTransactions();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-xl">
              <Wallet className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">FinTrack</h1>
              <p className="text-xs text-muted-foreground">Personal Finance Tracker</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Summary Cards */}
        <SummaryCards
          totalIncome={totals.totalIncome}
          totalExpenses={totals.totalExpenses}
          balance={totals.balance}
        />

        {/* Charts Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <div className="lg:col-span-2">
            <MonthlyChart data={monthlyData} />
          </div>
          <div>
            <CategoryBreakdown data={categoryBreakdown} />
          </div>
        </motion.div>

        {/* Transactions + Form Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <div className="lg:col-span-2">
            <TransactionList
              transactions={transactions}
              onDelete={deleteTransaction}
            />
          </div>
          <div>
            <AddTransactionForm onAdd={addTransaction} />
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <p className="text-center text-sm text-muted-foreground">
            FinTrack — Your finances, simplified. Data stored locally in your browser.
          </p>
        </div>
      </footer>
    </div>
  );
}
