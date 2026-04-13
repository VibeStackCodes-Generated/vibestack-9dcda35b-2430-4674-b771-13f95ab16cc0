import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CATEGORY_CONFIG, formatCurrency, TransactionCategory } from '@/lib/finance-data';
import { PieChart } from 'lucide-react';

interface CategoryBreakdownProps {
  data: { category: string; amount: number }[];
}

export function CategoryBreakdown({ data }: CategoryBreakdownProps) {
  const total = data.reduce((sum, d) => sum + d.amount, 0);

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg">
          <PieChart className="h-5 w-5 text-primary" />
          Expense Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="space-y-3">
          {data.map(({ category, amount }) => {
            const config = CATEGORY_CONFIG[category as TransactionCategory];
            const percentage = total > 0 ? (amount / total) * 100 : 0;
            return (
              <div key={category} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <span className="text-base">{config?.icon}</span>
                    <span className="font-medium">{config?.label || category}</span>
                  </span>
                  <span className="font-semibold text-foreground">{formatCurrency(amount)}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: config?.color || 'hsl(220 9% 46%)',
                    }}
                  />
                </div>
              </div>
            );
          })}
          {data.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-8">No expenses recorded yet</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
