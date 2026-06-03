import { motion } from 'framer-motion';
import { AlertTriangle, TrendingUp, Lightbulb } from 'lucide-react';
import { budgetCategories } from '@/lib/mockData';
import PageHeader from '@/components/shared/PageHeader';
import { Progress } from '@/components/ui/progress';

export default function Budget() {
  const totalAllocated = budgetCategories.reduce((s, b) => s + b.allocated, 0);
  const totalSpent = budgetCategories.reduce((s, b) => s + b.spent, 0);
  const remaining = totalAllocated - totalSpent;

  return (
    <div>
      <PageHeader title="Budget" subtitle="Track your spending limits and savings goals" />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-card border border-border p-6"
        >
          <p className="text-xs text-muted-foreground font-medium">Total Budget</p>
          <p className="text-2xl font-bold mt-1">KSh {totalAllocated.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-2">Monthly allocation</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="rounded-2xl bg-card border border-border p-6"
        >
          <p className="text-xs text-muted-foreground font-medium">Total Spent</p>
          <p className="text-2xl font-bold mt-1">KSh {totalSpent.toLocaleString()}</p>
          <Progress value={(totalSpent / totalAllocated) * 100} className="mt-3 h-2" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl bg-card border border-border p-6"
        >
          <p className="text-xs text-muted-foreground font-medium">Remaining</p>
          <p className={`text-2xl font-bold mt-1 ${remaining >= 0 ? 'text-success' : 'text-destructive'}`}>
            KSh {Math.abs(remaining).toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground mt-2">{remaining >= 0 ? 'Under budget' : 'Over budget'}</p>
        </motion.div>
      </div>

      {/* Budget Categories */}
      <div className="space-y-3">
        {budgetCategories.map((budget, i) => {
          const pct = (budget.spent / budget.allocated) * 100;
          const overBudget = pct > 100;

          return (
            <motion.div
              key={budget.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-2xl bg-card border p-5 transition-colors ${
                overBudget ? 'border-destructive/30 bg-destructive/5' : 'border-border'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{budget.icon}</span>
                  <div>
                    <p className="text-sm font-semibold flex items-center gap-2">
                      {budget.name}
                      {overBudget && <AlertTriangle className="w-3.5 h-3.5 text-destructive" />}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      KSh {budget.spent.toLocaleString()} of KSh {budget.allocated.toLocaleString()}
                    </p>
                  </div>
                </div>
                <span className={`text-sm font-bold ${overBudget ? 'text-destructive' : 'text-foreground'}`}>
                  {pct.toFixed(0)}%
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-muted overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(pct, 100)}%` }}
                  transition={{ duration: 0.8, delay: i * 0.05 }}
                  className={`h-full rounded-full ${
                    overBudget ? 'bg-destructive' : pct > 80 ? 'bg-warning' : 'bg-primary'
                  }`}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Savings Suggestion */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8 rounded-2xl border border-amber-500/25 bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-amber-500/10 p-6"
      >
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
            <Lightbulb className="w-5 h-5 text-amber-400" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1.5">
              <h4 className="text-sm font-bold">Smart Savings Tip</h4>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/25">AI Insight</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Based on your spending patterns, you could save an additional{' '}
              <span className="font-semibold text-emerald-400">KSh 320/month</span> by reducing entertainment
              spending and switching to a more affordable streaming plan. Your savings rate would increase to{' '}
              <span className="font-semibold text-amber-400">38%</span>.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}