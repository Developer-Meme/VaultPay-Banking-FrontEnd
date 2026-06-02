import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import StatusBadge from '@/components/shared/StatusBadge';
import TransactionIcon from '@/components/shared/TransactionIcon';

export default function RecentActivity({ transactions }) {
  const recent = transactions.slice(0, 6);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="rounded-2xl bg-card border border-border p-6"
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-sm font-semibold">Recent Activity</h3>
        <Link to="/transactions" className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
          View All <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="space-y-1">
        {recent.map((tx, i) => (
          <motion.div
            key={tx.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * i }}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <TransactionIcon iconKey={tx.icon} />
              <div>
                <p className="text-sm font-medium">{tx.name}</p>
                <p className="text-[11px] text-muted-foreground">{tx.category} · {tx.date}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-sm font-semibold ${tx.amount > 0 ? 'text-success' : 'text-foreground'}`}>
                {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
              </p>
              <StatusBadge status={tx.status} />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
