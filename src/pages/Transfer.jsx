import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, ArrowRight, User } from 'lucide-react';
import { recentRecipients } from '@/lib/mockData';
import PageHeader from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

export default function Transfer() {
  const [step, setStep] = useState('form'); // form, confirm, success
  const [form, setForm] = useState({ recipient: '', amount: '', currency: 'KES', note: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.recipient || !form.amount) return;
    setStep('confirm');
  };

  const handleConfirm = () => {
    setStep('success');
    toast.success('Transfer sent successfully!');
  };

  const handleReset = () => {
    setForm({ recipient: '', amount: '', currency: 'KES', note: '' });
    setStep('form');
  };

  const selectRecipient = (r) => {
    setForm(prev => ({ ...prev, recipient: r.email }));
  };

  return (
    <div>
      <PageHeader title="Send Money" subtitle="Transfer funds securely to anyone" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transfer Form */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {step === 'form' && (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="rounded-2xl bg-card border border-border p-6 lg:p-8"
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Recipient</Label>
                    <Input
                      placeholder="Email, phone, or username"
                      value={form.recipient}
                      onChange={(e) => setForm(p => ({ ...p, recipient: e.target.value }))}
                      className="h-12 rounded-xl"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2">
                      <Label className="text-sm font-medium mb-2 block">Amount</Label>
                      <Input
                        type="number"
                        placeholder="0.00"
                        value={form.amount}
                        onChange={(e) => setForm(p => ({ ...p, amount: e.target.value }))}
                        className="h-12 rounded-xl text-2xl font-bold"
                        min="0"
                        step="0.01"
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-medium mb-2 block">Currency</Label>
                      <Select value={form.currency} onValueChange={(v) => setForm(p => ({ ...p, currency: v }))}>
                        <SelectTrigger className="h-12 rounded-xl"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="KES">KES</SelectItem>
                          <SelectItem value="USD">USD</SelectItem>
                          <SelectItem value="EUR">EUR</SelectItem>
                          <SelectItem value="GBP">GBP</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium mb-2 block">Note (optional)</Label>
                    <Textarea
                      placeholder="What's this for?"
                      value={form.note}
                      onChange={(e) => setForm(p => ({ ...p, note: e.target.value }))}
                      className="rounded-xl resize-none"
                      rows={3}
                    />
                  </div>

                  <Button type="submit" className="w-full h-12 rounded-xl text-sm font-semibold gap-2" disabled={!form.recipient || !form.amount}>
                    Continue <ArrowRight className="w-4 h-4" />
                  </Button>
                </form>
              </motion.div>
            )}

            {step === 'confirm' && (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="rounded-2xl bg-card border border-border p-6 lg:p-8"
              >
                <h3 className="text-lg font-bold mb-6">Confirm Transfer</h3>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-sm text-muted-foreground">To</span>
                    <span className="text-sm font-medium">{form.recipient}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-sm text-muted-foreground">Amount</span>
                    <span className="text-2xl font-bold">KSh {parseFloat(form.amount || 0).toFixed(2)} {form.currency}</span>
                  </div>
                  {form.note && (
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-sm text-muted-foreground">Note</span>
                      <span className="text-sm">{form.note}</span>
                    </div>
                  )}
                  <div className="flex justify-between py-3">
                    <span className="text-sm text-muted-foreground">Fee</span>
                    <span className="text-sm font-medium text-success">Free</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep('form')} className="flex-1 h-12 rounded-xl">Back</Button>
                  <Button onClick={handleConfirm} className="flex-1 h-12 rounded-xl gap-2">
                    <Send className="w-4 h-4" /> Send Now
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl bg-card border border-border p-8 lg:p-12 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                  className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle2 className="w-10 h-10 text-success" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-2">Transfer Sent!</h3>
                <p className="text-muted-foreground mb-2">
                  KSh {parseFloat(form.amount || 0).toFixed(2)} {form.currency} sent to {form.recipient}
                </p>
                <p className="text-xs text-muted-foreground mb-8">Transaction ID: TXN-{Date.now().toString(36).toUpperCase()}</p>
                <Button onClick={handleReset} className="rounded-xl h-12 px-8">New Transfer</Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Recent Recipients */}
        <div className="rounded-2xl bg-card border border-border p-6">
          <h3 className="text-sm font-semibold mb-4">Recent Recipients</h3>
          <div className="space-y-2">
            {recentRecipients.map((r) => (
              <button
                key={r.id}
                onClick={() => selectRecipient(r)}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold shrink-0">
                  {r.avatar}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{r.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{r.email}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}