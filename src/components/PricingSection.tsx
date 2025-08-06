import React, { useState } from 'react';
import { Check, Star } from 'lucide-react';
import { SubscriptionTier } from '../types';
import { usePaymentContext } from '../hooks/usePaymentContext';

const tiers: SubscriptionTier[] = [
  {
    name: 'Free',
    price: '$0',
    features: [
      'Basic mempool monitoring',
      'Limited historical data (7 days)',
      'Basic transaction tracking',
      'Community support'
    ]
  },
  {
    name: 'Pro',
    price: '$29',
    features: [
      'Advanced clustering analysis',
      'Historical data (90 days)',
      'Real-time alerts',
      'Risk assessment scoring',
      'Priority support',
      'Export capabilities'
    ],
    isPopular: true
  },
  {
    name: 'Enterprise',
    price: '$99',
    features: [
      'Full historical data access',
      'Custom clustering algorithms',
      'API access',
      'Advanced risk analytics',
      'Dedicated support',
      'Custom integrations',
      'Compliance reporting'
    ]
  }
];

export function PricingSection() {
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const { createSession } = usePaymentContext();

  const handleSubscribe = async (tier: SubscriptionTier) => {
    if (tier.name === 'Free') return;
    
    try {
      setSelectedTier(tier.name);
      await createSession(tier.price);
      alert(`Successfully subscribed to ${tier.name} plan!`);
    } catch (error) {
      console.error('Subscription failed:', error);
      alert('Subscription failed. Please try again.');
    } finally {
      setSelectedTier(null);
    }
  };

  return (
    <div id="pricing" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Choose Your Analytics Plan
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Get the insights you need with our flexible subscription tiers. 
            From basic monitoring to enterprise-grade analytics.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`glass-effect rounded-lg p-8 card-hover relative ${
                tier.isPopular ? 'ring-2 ring-crypto-500' : ''
              }`}
            >
              {tier.isPopular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-crypto-500 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
                    <Star className="h-4 w-4 mr-1" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-white mb-2">{tier.name}</h3>
                <div className="text-3xl font-bold text-white mb-1">
                  {tier.price}
                  {tier.price !== '$0' && <span className="text-lg text-slate-400">/month</span>}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="h-4 w-4 text-crypto-500 mr-3 flex-shrink-0" />
                    <span className="text-slate-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe(tier)}
                disabled={selectedTier === tier.name}
                className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${
                  tier.isPopular
                    ? 'bg-crypto-500 hover:bg-crypto-600 text-white'
                    : tier.name === 'Free'
                    ? 'bg-slate-700 hover:bg-slate-600 text-white'
                    : 'bg-slate-800 hover:bg-slate-700 text-white'
                } ${selectedTier === tier.name ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {selectedTier === tier.name
                  ? 'Processing...'
                  : tier.name === 'Free'
                  ? 'Current Plan'
                  : `Subscribe to ${tier.name}`
                }
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}