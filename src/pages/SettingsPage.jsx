import { motion } from 'framer-motion';
import { User, Lock, Bell, Shield, Code, ExternalLink } from 'lucide-react';
import PageHeader from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';

export default function SettingsPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader title="Settings" subtitle="Manage your account preferences" />

      <div className="space-y-6">
        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-card border border-border p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <User className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-bold">Profile</h3>
          </div>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl gradient-border flex items-center justify-center text-white text-xl font-bold">
              VM
            </div>
            <div>
              <p className="font-semibold">Victor Meme</p>
              <p className="text-xs text-muted-foreground">victor@vaultpay.com</p>
              <p className="text-xs text-primary font-medium mt-0.5">Premium Account</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs mb-1.5 block">Full Name</Label>
              <Input defaultValue="Victor Meme" className="rounded-xl" />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">Email</Label>
              <Input defaultValue="victor@vaultpay.com" className="rounded-xl" />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">Phone</Label>
              <Input defaultValue="+1 (555) 123-4567" className="rounded-xl" />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">Language</Label>
              <Input defaultValue="English" className="rounded-xl" />
            </div>
          </div>
          <Button className="mt-6 rounded-xl">Save Changes</Button>
        </motion.div>

        {/* Security */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl bg-card border border-border p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <Lock className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-bold">Security</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Two-Factor Authentication</p>
                <p className="text-xs text-muted-foreground">Add an extra layer of security</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Biometric Login</p>
                <p className="text-xs text-muted-foreground">Use fingerprint or face recognition</p>
              </div>
              <Switch />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Login Notifications</p>
                <p className="text-xs text-muted-foreground">Get notified of new logins</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </motion.div>

        {/* Notification Preferences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-2xl bg-card border border-border p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-bold">Notifications</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Transaction Alerts</p>
                <p className="text-xs text-muted-foreground">Notify on every transaction</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Budget Alerts</p>
                <p className="text-xs text-muted-foreground">Notify when nearing budget limit</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Marketing Emails</p>
                <p className="text-xs text-muted-foreground">Receive product updates</p>
              </div>
              <Switch />
            </div>
          </div>
        </motion.div>

        {/* About */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10 p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <Code className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-bold">About This Platform</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Platform</span>
              <span className="font-medium">VaultPay v2.0</span>
            </div>
            <Separator />
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Developer</span>
              <span className="font-semibold text-primary">Victor Meme</span>
            </div>
            <Separator />
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Architecture</span>
              <span className="font-medium">React + Vite + Tailwind</span>
            </div>
            <Separator />
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Build</span>
              <span className="font-mono text-xs">2026.06.01</span>
            </div>
          </div>
          <div className="mt-5 p-4 rounded-xl bg-card/80 border border-border">
            <p className="text-xs text-muted-foreground text-center leading-relaxed">
              Crafted with precision by <span className="font-bold text-foreground">Victor Meme</span>
              <br />
              <span className="text-muted-foreground/60">Premium Fintech Dashboard · Production Ready</span>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
