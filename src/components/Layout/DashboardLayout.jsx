import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:ml-[260px]">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <motion.main
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="p-4 lg:p-8 max-w-[1400px] mx-auto"
        >
          <Outlet />
        </motion.main>
        {/* Footer */}
        <footer className="lg:ml-0 border-t border-border py-6 px-8 text-center">
          <p className="text-xs text-muted-foreground">
            © 2026 VaultPay. All rights reserved. <span className="mx-2">·</span> Developed by <span className="font-semibold text-primary">Victor Meme</span>
          </p>
        </footer>
      </div>
    </div>
  );
}