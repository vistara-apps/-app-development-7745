import React from 'react';
import { TrendingUp, Shield, Eye } from 'lucide-react';

export function Hero() {
  return (
    <div className="gradient-bg py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Uncover Hidden Connections
          <span className="block text-crypto-500">in the Blockchain</span>
        </h1>
        
        <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
          An agentic app that clusters on-chain wallets based on mempool similarity 
          to provide analytical insights and risk mitigation.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <Eye className="h-12 w-12 text-crypto-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Real-Time Monitoring</h3>
            <p className="text-slate-400">
              Continuously track mempool data to identify wallet clusters and detect patterns
            </p>
          </div>
          
          <div className="text-center">
            <TrendingUp className="h-12 w-12 text-crypto-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Trend Identification</h3>
            <p className="text-slate-400">
              Detect shifts in on-chain activity and understand wallet behavior over time
            </p>
          </div>
          
          <div className="text-center">
            <Shield className="h-12 w-12 text-crypto-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Risk Mitigation</h3>
            <p className="text-slate-400">
              Identify potential risks and suspicious activities through wallet clustering
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}