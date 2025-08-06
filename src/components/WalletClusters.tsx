import React, { useState, useEffect } from 'react';
import { BlockchainApiService } from '../services/blockchainApi';
import { Cluster } from '../types';
import { Users, AlertTriangle, TrendingUp } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function WalletClusters() {
  const [clusters, setClusters] = useState<Cluster[]>([]);
  const [loading, setLoading] = useState(true);
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  useEffect(() => {
    const fetchClusters = async () => {
      try {
        const api = BlockchainApiService.getInstance();
        const data = await api.analyzeWalletClusters();
        setClusters(data);
      } catch (error) {
        console.error('Failed to fetch clusters:', error);
      } finally {
        setLoading(false);
      }
    };

    if (paid) {
      fetchClusters();
    }
  }, [paid]);

  const handlePayment = async () => {
    try {
      await createSession("$15");
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const getRiskColor = (score: number) => {
    if (score > 70) return 'text-red-400';
    if (score > 40) return 'text-yellow-400';
    return 'text-green-400';
  };

  if (!paid) {
    return (
      <div className="glass-effect rounded-lg p-8 text-center card-hover">
        <Users className="h-16 w-16 text-crypto-500 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-white mb-4">Wallet Cluster Analysis</h2>
        <p className="text-slate-400 mb-6">
          Unlock advanced wallet clustering analysis to identify hidden connections and patterns in blockchain transactions.
        </p>
        <div className="bg-slate-800 rounded-lg p-4 mb-6">
          <h3 className="text-lg font-semibold text-white mb-2">Premium Feature - $15</h3>
          <ul className="text-sm text-slate-300 space-y-1">
            <li>• Advanced clustering algorithms</li>
            <li>• Historical pattern analysis</li>
            <li>• Risk assessment scoring</li>
            <li>• Real-time cluster updates</li>
          </ul>
        </div>
        <button
          onClick={handlePayment}
          className="bg-crypto-500 hover:bg-crypto-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          Unlock Cluster Analysis
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="glass-effect rounded-lg p-6 animate-pulse">
        <div className="h-4 bg-slate-700 rounded w-1/4 mb-4"></div>
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-20 bg-slate-700 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-effect rounded-lg p-6 card-hover">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white flex items-center">
          <Users className="h-5 w-5 mr-2 text-crypto-500" />
          Wallet Clusters
        </h2>
        <span className="text-sm text-slate-400">
          {clusters.length} clusters identified
        </span>
      </div>

      <div className="space-y-4">
        {clusters.map((cluster) => (
          <div key={cluster.cluster_id} className="bg-slate-800 rounded-lg p-4 hover:bg-slate-750 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-crypto-500 rounded-full"></div>
                <span className="font-medium text-white">Cluster {cluster.cluster_id}</span>
                <span className="text-sm text-slate-400">({cluster.size} wallets)</span>
              </div>
              <div className="flex items-center space-x-2">
                <AlertTriangle className={`h-4 w-4 ${getRiskColor(cluster.risk_score)}`} />
                <span className={`text-sm font-medium ${getRiskColor(cluster.risk_score)}`}>
                  Risk: {cluster.risk_score.toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-slate-400">Activity Patterns</p>
                <p className="text-white">{cluster.activity_patterns.length}</p>
              </div>
              <div>
                <p className="text-slate-400">Last Activity</p>
                <p className="text-white">
                  {new Date(cluster.activity_patterns[0]?.last_seen || Date.now()).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Primary Pattern</p>
                <p className="text-white">{cluster.activity_patterns[0]?.pattern_type || 'N/A'}</p>
              </div>
              <div>
                <p className="text-slate-400">Frequency</p>
                <p className="text-white">{cluster.activity_patterns[0]?.frequency.toFixed(1) || 0}/day</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}