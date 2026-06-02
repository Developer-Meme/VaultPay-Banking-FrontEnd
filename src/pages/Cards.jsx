import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wifi, Snowflake, Lock, Plus, Shield, CreditCard } from 'lucide-react';
import { cardsData } from '@/lib/mockData';
import PageHeader from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export default function Cards() {
  const [cards, setCards] = useState(cardsData);

  const toggleFreeze = (id) => {
    setCards(prev => prev.map(c => c.id === id ? { ...c, frozen: !c.frozen } : c));
  };

  return (
    <div>
      <PageHeader title="Cards" subtitle="Manage your virtual and physical cards">
        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2 rounded-xl">
              <Plus className="w-4 h-4" /> Add Card
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-2xl">
            <DialogHeader>
              <DialogTitle>Add New Card</DialogTitle>
            </DialogHeader>
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">
                New card creation is coming soon.<br />Stay tuned for updates!
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="space-y-4"
          >
            {/* Card Visual */}
            <div className={`relative rounded-2xl bg-gradient-to-br ${card.color} p-6 text-white aspect-[1.6/1] flex flex-col justify-between overflow-hidden shadow-xl ${
              card.frozen ? 'opacity-60 grayscale' : ''
            }`}>
              {/* Decorative elements */}
              <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10" />
              <div className="absolute -left-4 -bottom-4 w-24 h-24 rounded-full bg-white/5" />

              {card.frozen && (
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-10 rounded-2xl">
                  <div className="flex items-center gap-2 bg-black/50 px-4 py-2 rounded-xl">
                    <Snowflake className="w-4 h-4" />
                    <span className="text-sm font-semibold">Frozen</span>
                  </div>
                </div>
              )}

              <div className="flex justify-between items-start relative z-10">
                <div>
                  <p className="text-xs text-white/70 font-medium">VaultPay</p>
                  <p className="text-[10px] text-white/50">{card.type}</p>
                </div>
                <Wifi className="w-5 h-5 text-white/70 rotate-90" />
              </div>

              <div className="relative z-10">
                <p className="text-lg font-mono tracking-[0.2em] mb-3">{card.number}</p>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-white/60 uppercase">Card Holder</p>
                    <p className="text-xs font-semibold">{card.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-white/60 uppercase">Expires</p>
                    <p className="text-xs font-semibold">{card.expiry}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card Controls */}
            <div className="rounded-2xl bg-card border border-border p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Freeze Card</span>
                </div>
                <Switch
                  checked={card.frozen}
                  onCheckedChange={() => toggleFreeze(card.id)}
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-muted-foreground">Spending Limit</span>
                  <span className="font-medium">KSh {card.spent.toLocaleString()} / KSh {card.limit.toLocaleString()}</span>
                </div>
                <Progress value={(card.spent / card.limit) * 100} className="h-2" />
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-muted-foreground">Balance</span>
                <span className="text-lg font-bold">KSh {card.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}