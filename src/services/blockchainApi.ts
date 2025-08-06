import axios from 'axios';
import { MempoolData, Transaction, Wallet, Cluster } from '../types';

const MEMPOOL_API = 'https://mempool.space/api/v1';

export class BlockchainApiService {
  private static instance: BlockchainApiService;

  static getInstance(): BlockchainApiService {
    if (!BlockchainApiService.instance) {
      BlockchainApiService.instance = new BlockchainApiService();
    }
    return BlockchainApiService.instance;
  }

  async getMempoolData(): Promise<MempoolData> {
    try {
      const response = await axios.get(`${MEMPOOL_API}/mempool`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch mempool data:', error);
      // Return mock data for demo
      return {
        count: 12543,
        vsize: 45678901,
        total_fee: 98765432,
        fee_histogram: [[1, 100], [2, 250], [3, 500], [4, 300], [5, 150]]
      };
    }
  }

  async getRecentTransactions(): Promise<Transaction[]> {
    try {
      const response = await axios.get(`${MEMPOOL_API}/mempool/recent`);
      return response.data || this.getMockTransactions();
    } catch (error) {
      console.error('Failed to fetch recent transactions:', error);
      return this.getMockTransactions();
    }
  }

  async analyzeWalletClusters(): Promise<Cluster[]> {
    // Mock implementation for demo
    return this.getMockClusters();
  }

  private getMockTransactions(): Transaction[] {
    return Array.from({ length: 10 }, (_, i) => ({
      tx_id: `tx_${i}_${Date.now()}`,
      timestamp: Date.now() - (i * 60000),
      value: Math.random() * 10,
      fees: Math.random() * 0.01,
      input_addresses: [`addr_in_${i}`],
      output_addresses: [`addr_out_${i}`]
    }));
  }

  private getMockClusters(): Cluster[] {
    return Array.from({ length: 5 }, (_, i) => ({
      cluster_id: `cluster_${i}`,
      size: Math.floor(Math.random() * 100) + 10,
      activity_patterns: [
        {
          pattern_type: 'high_frequency',
          frequency: Math.random() * 100,
          last_seen: Date.now() - (i * 3600000)
        }
      ],
      risk_score: Math.random() * 100,
      wallets: []
    }));
  }
}