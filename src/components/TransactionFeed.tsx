import React, { useState, useEffect } from 'react';
import { BlockchainApiService } from '../services/blockchainApi';
import { Transaction } from '../types';
import { ArrowRight, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export function TransactionFeed() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const api = BlockchainApiService.getInstance();
        const data = await api.getRecentTransactions();
        setTransactions(data);
      } catch (error) {
        console.error('Failed to fetch transactions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
    const interval = setInterval(fetchTransactions, 15000); // Update every 15 seconds

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="glass-effect rounded-lg p-6 animate-pulse">
        <div className="h-4 bg-slate-700 rounded w-1/4 mb-4"></div>
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-slate-700 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-effect rounded-lg p-6 card-hover">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white flex items-center">
          <Clock className="h-5 w-5 mr-2 text-crypto-500" />
          Recent Transactions
        </h2>
        <span className="text-sm text-slate-400">Last updated: now</span>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {transactions.map((tx) => (
          <div key={tx.tx_id} className="bg-slate-800 rounded-lg p-4 hover:bg-slate-750 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <div className="font-mono text-sm text-crypto-500">
                {tx.tx_id.substring(0, 16)}...
              </div>
              <div className="text-sm text-slate-400">
                {formatDistanceToNow(new Date(tx.timestamp), { addSuffix: true })}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-400">
                  {tx.input_addresses[0]?.substring(0, 8)}...
                </span>
                <ArrowRight className="h-3 w-3 text-slate-500" />
                <span className="text-xs text-slate-400">
                  {tx.output_addresses[0]?.substring(0, 8)}...
                </span>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-white">
                  {tx.value.toFixed(4)} BTC
                </div>
                <div className="text-xs text-slate-400">
                  Fee: {tx.fees.toFixed(6)} BTC
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}