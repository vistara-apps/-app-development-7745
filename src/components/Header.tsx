import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { BarChart3, Shield } from 'lucide-react';

export function Header() {
  return (
    <header className="glass-effect border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-8 w-8 text-crypto-500" />
              <span className="text-xl font-bold text-white">CryptoCluster</span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#dashboard" className="text-slate-300 hover:text-white transition-colors">
              Dashboard
            </a>
            <a href="#analytics" className="text-slate-300 hover:text-white transition-colors">
              Analytics
            </a>
            <a href="#clusters" className="text-slate-300 hover:text-white transition-colors">
              Clusters
            </a>
            <a href="#pricing" className="text-slate-300 hover:text-white transition-colors">
              Pricing
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
}