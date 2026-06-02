import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, Menu, User, LogOut, Settings, ChevronDown, Gem, Layers } from 'lucide-react';
import { useTheme } from '@/lib/ThemeContext';
import { notificationsData } from '@/lib/mockData';

export default function Topbar({ onMenuClick }) {
  const [showProfile, setShowProfile] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const unreadCount = notificationsData.filter(n => !n.read).length;
  const { theme, toggle } = useTheme();

  return (
    <header className="h-16 border-b border-border bg-card/80 glass-effect sticky top-0 z-30 flex items-center justify-between px-4 lg:px-8">
      {/* Left: Menu + Search */}
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick} className="lg:hidden p-2 rounded-xl hover:bg-muted transition-colors">
          <Menu className="w-5 h-5" />
        </button>
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search transactions, recipients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-64 lg:w-80 h-10 pl-10 pr-4 rounded-xl bg-muted border-0 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      {/* Right: Theme Toggle + Notifications + Profile */}
      <div className="flex items-center gap-2">
        <button
          onClick={toggle}
          title={theme === 'luxury' ? 'Switch to Default' : 'Switch to Luxury'}
          className={`p-2.5 rounded-xl transition-all duration-300 ${
            theme === 'luxury'
              ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30'
              : 'hover:bg-muted text-muted-foreground hover:text-foreground'
          }`}
        >
          {theme === 'luxury' ? <Layers className="w-4 h-4" /> : <Gem className="w-4 h-4" />}
        </button>
        <Link
          to="/notifications"
          className="relative p-2.5 rounded-xl hover:bg-muted transition-colors"
        >
          <Bell className="w-5 h-5 text-muted-foreground" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-destructive text-[9px] flex items-center justify-center text-white font-bold">
              {unreadCount}
            </span>
          )}
        </Link>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2.5 p-1.5 pr-3 rounded-xl hover:bg-muted transition-colors"
          >
            <div className="w-8 h-8 rounded-xl gradient-border flex items-center justify-center text-white text-xs font-bold">
              VM
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold leading-tight">Victor Meme</p>
              <p className="text-[10px] text-muted-foreground">Premium</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground hidden md:block" />
          </button>

          <AnimatePresence>
            {showProfile && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowProfile(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-12 w-56 bg-card border border-border rounded-xl shadow-xl z-50 overflow-hidden"
                >
                  <div className="p-4 border-b border-border">
                    <p className="text-sm font-semibold">Victor Meme</p>
                    <p className="text-xs text-muted-foreground">victor@vaultpay.com</p>
                  </div>
                  <div className="p-1.5">
                    <Link to="/settings" onClick={() => setShowProfile(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-muted transition-colors">
                      <User className="w-4 h-4 text-muted-foreground" />
                      Profile
                    </Link>
                    <Link to="/settings" onClick={() => setShowProfile(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-muted transition-colors">
                      <Settings className="w-4 h-4 text-muted-foreground" />
                      Settings
                    </Link>
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-colors">
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                  <div className="p-3 border-t border-border">
                    <p className="text-[10px] text-muted-foreground text-center">Developed by Victor Meme</p>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}