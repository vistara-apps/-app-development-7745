import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BlockchainApiService } from '../services/blockchainApi';
import { MempoolData } from '../types';
import { Activity, TrendingUp, DollarSign } from 'lucide-react';

export function MempoolMonitor() {
  const [mempoolData, setMempoolData] = useState<MempoolData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const api = BlockchainApiService.getInstance();
        const data = await api.getMempoolData();
        setMempoolData(data);
      } catch (error) {
        console.error('Failed to fetch mempool data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="glass-effect rounded-lg p-6 animate-pulse">
        <div className="h-4 bg-slate-700 rounded w-1/4 mb-4"></div>
        <div className="h-40 bg-slate-700 rounded"></div>
      </div>
    );
  }

  const chartData = mempoolData?.fee_histogram?.map(([fee, count], index) => ({
    feeRange: `${fee}-${fee + 1}`,
    transactions: count,
  })) || [];

  return (
    <div className="glass-effect rounded-lg p-6 card-hover">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white flex items-center">
          <Activity className="h-5 w-5 mr-2 text-crypto-500" />
          Real-Time Mempool Monitor
        </h2>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-slate-400">Live</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Pending Transactions</p>
              <p className="text-2xl font-bold text-white">{mempoolData?.count.toLocaleString()}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-crypto-500" />
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Total Size (vBytes)</p>
              <p className="text-2xl font-bold text-white">{(mempoolData?.vsize || 0).toLocaleString()}</p>
            </div>
            <Activity className="h-8 w-8 text-crypto-500" />
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Total Fees (sats)</p>
              <p className="text-2xl font-bold text-white">{(mempoolData?.total_fee || 0).toLocaleString()}</p>
            </div>
            <DollarSign className="h-8 w-8 text-crypto-500" />
          </div>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="feeRange" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: '1px solid #374151',
                borderRadius: '6px'
              }}
            />
            <Bar dataKey="transactions" fill="#0ea5e9" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}