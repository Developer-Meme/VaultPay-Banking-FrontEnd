import { motion } from 'framer-motion';
import { Eye, EyeOff, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useState } from 'react';
import AnimatedCounter from '@/components/shared/AnimatedCounter';

export default function BalanceCard({ account }) {
  const [hidden, setHidden] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl gradient-border p-[1px]"
    >
      <div className="rounded-2xl bg-card p-6 lg:p-8 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-primary/5" />
        <div className="absolute -right-4 -bottom-8 w-24 h-24 rounded-full bg-accent/5" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Total Balance</p>
              <div className="text-3xl lg:text-4xl font-bold mt-1 tracking-tight">
                {hidden ? '••••••' : <AnimatedCounter value={account.totalBalance} />}
              </div>
            </div>
            <button
              onClick={() => setHidden(!hidden)}
              className="p-2.5 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
            >
              {hidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded-xl bg-muted/50">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded-lg bg-success/10 flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5 text-success" />
                </div>
                <span className="text-xs text-muted-foreground">Income</span>
              </div>
              <p className="text-lg font-bold text-success">
                {hidden ? '••••' : <AnimatedCounter value={account.monthlyIncome} />}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-muted/50">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded-lg bg-destructive/10 flex items-center justify-center">
                  <ArrowDownRight className="w-3.5 h-3.5 text-destructive" />
                </div>
                <span className="text-xs text-muted-foreground">Expenses</span>
              </div>
              <p className="text-lg font-bold text-destructive">
                {hidden ? '••••' : <AnimatedCounter value={account.monthlyExpenses} />}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <div className="flex items-center gap-1 text-success text-xs font-medium">
              <TrendingUp className="w-3.5 h-3.5" />
              +{account.savingsRate}%
            </div>
            <span className="text-xs text-muted-foreground">savings rate this month</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}