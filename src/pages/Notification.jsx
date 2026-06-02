import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Shield, PiggyBank, Settings, Check, CheckCheck } from 'lucide-react';
import { notificationsData } from '@/lib/mockData';
import PageHeader from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const typeIcons = {
  transaction: Bell,
  security: Shield,
  budget: PiggyBank,
  system: Settings,
};

const typeColors = {
  transaction: 'bg-primary/10 text-primary',
  security: 'bg-destructive/10 text-destructive',
  budget: 'bg-warning/10 text-warning',
  system: 'bg-muted text-muted-foreground',
};

export default function Notifications() {
  const [notifications, setNotifications] = useState(notificationsData);
  const [filter, setFilter] = useState('all');

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const filtered = filter === 'all'
    ? notifications
    : filter === 'unread'
    ? notifications.filter(n => !n.read)
    : notifications.filter(n => n.type === filter);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div>
      <PageHeader title="Notifications" subtitle={`${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`}>
        <Button variant="outline" className="gap-2 rounded-xl text-sm" onClick={markAllRead} disabled={unreadCount === 0}>
          <CheckCheck className="w-4 h-4" /> Mark all read
        </Button>
      </PageHeader>

      <Tabs value={filter} onValueChange={setFilter} className="mb-6">
        <TabsList className="rounded-xl">
          <TabsTrigger value="all" className="rounded-lg text-xs">All</TabsTrigger>
          <TabsTrigger value="unread" className="rounded-lg text-xs">Unread ({unreadCount})</TabsTrigger>
          <TabsTrigger value="transaction" className="rounded-lg text-xs">Transactions</TabsTrigger>
          <TabsTrigger value="security" className="rounded-lg text-xs">Security</TabsTrigger>
          <TabsTrigger value="budget" className="rounded-lg text-xs">Budget</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-2">
        <AnimatePresence>
          {filtered.map((notif, i) => {
            const Icon = typeIcons[notif.type];
            return (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => markAsRead(notif.id)}
                className={`flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${
                  notif.read
                    ? 'bg-card border-border hover:bg-muted/30'
                    : 'bg-primary/[0.03] border-primary/10 hover:bg-primary/[0.06]'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${typeColors[notif.type]}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-sm font-semibold ${!notif.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {notif.title}
                    </p>
                    <span className="text-[11px] text-muted-foreground shrink-0">{notif.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{notif.message}</p>
                </div>
                {!notif.read && (
                  <div className="w-2.5 h-2.5 rounded-full bg-primary shrink-0 mt-1.5" />
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Bell className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">No notifications to show</p>
          </div>
        )}
      </div>

      {/* Branding */}
      <div className="mt-12 text-center">
        <p className="text-[11px] text-muted-foreground/50">
          Crafted with precision by <span className="font-semibold">Victor Meme</span>
        </p>
      </div>
    </div>
  );
}