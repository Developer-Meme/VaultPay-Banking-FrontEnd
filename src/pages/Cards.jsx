import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wifi, Snowflake, Lock, Plus, Shield, CreditCard } from 'lucide-react';
import { cardsData } from '@/lib/mockData';
import PageHeader from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { CardArt1, CardArt2, CardArt3 } from '@/components/cards/CardArt';

const cardArts = [CardArt1, CardArt2, CardArt3];

// Card type logo SVGs
function VisaLogo() {
  return (
    <svg viewBox="0 0 48 16" fill="white" width="38" height="13">
      <path d="M18.3 0.7L11.9 15.3H7.7L4.6 3.7C4.4 2.9 4.2 2.6 3.6 2.3 2.7 1.8 1.2 1.3 0 1L0.1 0.7H6.8C7.7 0.7 8.5 1.3 8.7 2.3L10.3 10.9 14.5 0.7H18.3ZM34.2 10.3C34.2 6.6 29 6.4 29 4.7 29 4.2 29.5 3.6 30.6 3.5 32.1 3.4 33.7 3.7 35 4.3L35.6 1.2C34.3 0.7 32.8 0.4 31.3 0.4 27.7 0.4 25.2 2.3 25.2 5 25.2 7 27 8.1 28.4 8.8 29.8 9.5 30.3 9.9 30.3 10.5 30.3 11.5 29.1 11.9 27.9 11.9 26.2 11.9 24.5 11.5 23 10.7L22.4 13.9C24 14.7 25.8 15 27.6 15 31.5 15 33.9 13.1 34.2 10.3ZM44.1 15.3H47.5L44.5 0.7H41.5C40.7 0.7 40 1.2 39.7 2L34.3 15.3H38.1L38.9 13H43.6L44.1 15.3ZM39.9 10L41.7 5 42.8 10H39.9ZM23.4 0.7L20.2 15.3H16.6L19.8 0.7H23.4Z"/>
    </svg>
  );
}

function MastercardLogo() {
  return (
    <svg viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg" width="38" height="24">
      <circle cx="15" cy="12" r="12" fill="#EB001B" />
      <circle cx="23" cy="12" r="12" fill="#F79E1B" />
      <path d="M19 5.3a12 12 0 0 1 0 13.4A12 12 0 0 1 19 5.3z" fill="#FF5F00" />
    </svg>
  );
}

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
        {cards.map((card, i) => {
          const Art = cardArts[i % cardArts.length];
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="space-y-4"
            >
              {/* Card Visual */}
              <div className={`relative rounded-2xl aspect-[1.6/1] flex flex-col justify-between overflow-hidden shadow-2xl ${
                card.frozen ? 'opacity-60 grayscale' : ''
              }`} style={{ backgroundColor: '#0a0010' }}>

                {/* Cyberpunk art background */}
                <Art />

                {/* Frozen overlay */}
                {card.frozen && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-20 rounded-2xl">
                    <div className="flex items-center gap-2 bg-black/60 px-4 py-2 rounded-xl backdrop-blur-sm">
                      <Snowflake className="w-4 h-4 text-cyan-400" />
                      <span className="text-sm font-semibold text-white">Frozen</span>
                    </div>
                  </div>
                )}

                {/* Card content */}
                <div className="relative z-10 flex flex-col h-full p-6 justify-between">
                  {/* Top row */}
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-white/80 font-semibold tracking-widest uppercase">VaultPay</p>
                    </div>
                    <Wifi className="w-5 h-5 text-white/70 rotate-90" />
                  </div>

                  {/* Bottom info */}
                  <div>
                    <p className="text-lg font-mono tracking-[0.18em] mb-3 text-white drop-shadow">{card.number}</p>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[9px] text-white/50 uppercase tracking-wider mb-0.5">Card Holder</p>
                        <p className="text-xs font-semibold text-white">{card.name}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[9px] text-white/50 uppercase tracking-wider mb-0.5">Expires</p>
                        <p className="text-xs font-semibold text-white">{card.expiry}</p>
                      </div>
                      <div>
                        {card.type === 'Visa' ? <VisaLogo /> : <MastercardLogo />}
                      </div>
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
          );
        })}
      </div>
    </div>
  );
}
