import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Dashboard } from './components/Dashboard';
import { PricingSection } from './components/PricingSection';

function App() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <Hero />
      <Dashboard />
      <PricingSection />
      
      <footer className="bg-slate-900 border-t border-slate-700 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-400">
            © 2024 CryptoCluster. Uncover hidden connections in the blockchain.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;