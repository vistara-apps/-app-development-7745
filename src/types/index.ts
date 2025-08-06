export interface Wallet {
  address: string;
  balance: number;
  transaction_history: Transaction[];
  cluster_id: string;
}

export interface Cluster {
  cluster_id: string;
  size: number;
  activity_patterns: ActivityPattern[];
  risk_score: number;
  wallets: Wallet[];
}

export interface Transaction {
  tx_id: string;
  timestamp: number;
  value: number;
  fees: number;
  input_addresses: string[];
  output_addresses: string[];
}

export interface ActivityPattern {
  pattern_type: string;
  frequency: number;
  last_seen: number;
}

export interface MempoolData {
  count: number;
  vsize: number;
  total_fee: number;
  fee_histogram: number[][];
}

export interface SubscriptionTier {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}