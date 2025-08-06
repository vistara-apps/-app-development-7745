import React from 'react';
import { MempoolMonitor } from './MempoolMonitor';
import { WalletClusters } from './WalletClusters';
import { TransactionFeed } from './TransactionFeed';

export function Dashboard() {
  return (
    <div id="dashboard" className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
          <p className="text-slate-400">
            Real-time blockchain monitoring and wallet cluster analysis
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <MempoolMonitor />
            <WalletClusters />
          </div>
          
          <div className="space-y-8">
            <TransactionFeed />
          </div>
        </div>
      </div>
    </div>
  );
}