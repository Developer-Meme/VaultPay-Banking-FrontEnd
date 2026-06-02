import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, Download, Plus, ArrowLeftRight } from 'lucide-react';

const actions = [
  { label: 'Send Money', icon: Send, color: 'bg-primary/10 text-primary', path: '/transfer' },
  { label: 'Request', icon: Download, color: 'bg-success/10 text-success', path: '/transfer' },
  { label: 'Top Up', icon: Plus, color: 'bg-accent/10 text-accent', path: '/transfer' },
  { label: 'Exchange', icon: ArrowLeftRight, color: 'bg-warning/10 text-warning', path: '/transfer' },
];

export default function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="rounded-2xl bg-card border border-border p-6"
    >
      <h3 className="text-sm font-semibold mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <Link
            key={action.label}
            to={action.path}
            className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-muted transition-all duration-200 group"
          >
            <div className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
              <action.icon className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">{action.label}</span>
          </Link>
        ))}
      </div>
    </motion.div>
  );
}