import { Decimal } from 'decimal.js';
import { INITIAL_TREASURY } from '../constants/finance';

export enum TransactionType {
  DEBIT = 'DEBIT',
  CREDIT = 'CREDIT'
}

export enum Currency {
  MXN = 'MXN',
  USD = 'USD'
}

export interface Transaction {
  id: string;
  type: TransactionType;
  currency: Currency;
  amount: Decimal;
  description: string;
  timestamp: Date;
  hash: string;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
}

export class LedgerEngine {
  private static instance: LedgerEngine;
  private balances: Record<Currency, Decimal>;
  private history: Transaction[];

  private constructor() {
    this.balances = {
      [Currency.MXN]: INITIAL_TREASURY.MXN,
      [Currency.USD]: INITIAL_TREASURY.USD
    };
    this.history = [];
    this.seedHistory();
  }

  public static getInstance(): LedgerEngine {
    if (!LedgerEngine.instance) {
      LedgerEngine.instance = new LedgerEngine();
    }
    return LedgerEngine.instance;
  }

  private seedHistory() {
    // Simulate some historical data for the 10Y ledger requirement
    const years = [2016, 2018, 2020, 2022, 2024];
    years.forEach(year => {
      this.history.push({
        id: Math.random().toString(36).substring(7).toUpperCase(),
        type: TransactionType.CREDIT,
        currency: Currency.USD,
        amount: new Decimal("10000000"),
        description: `Institutional Liquidity Injection ${year}`,
        timestamp: new Date(year, 0, 1),
        hash: btoa(`seed-${year}`),
        status: 'COMPLETED'
      });
    });
  }

  public getBalance(currency: Currency): Decimal {
    return this.balances[currency];
  }

  public getHistory(): Transaction[] {
    return [...this.history].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  public async executeTransfer(
    amount: Decimal, 
    currency: Currency, 
    description: string,
    type: TransactionType = TransactionType.DEBIT
  ): Promise<Transaction> {
    
    // Liquidity validation
    if (type === TransactionType.DEBIT && this.balances[currency].lessThan(amount)) {
      throw new Error("INSUFFICIENT_LIQUIDITY: Transaction rejected by GoldPayments AI Core.");
    }

    // Double entry simulation (Simplified for UI state)
    if (type === TransactionType.DEBIT) {
      this.balances[currency] = this.balances[currency].minus(amount);
    } else {
      this.balances[currency] = this.balances[currency].plus(amount);
    }

    const transaction: Transaction = {
      id: Math.random().toString(36).substring(2, 10).toUpperCase(),
      type,
      currency,
      amount,
      description,
      timestamp: new Date(),
      hash: btoa(Date.now().toString() + amount.toString()),
      status: 'COMPLETED'
    };

    this.history.push(transaction);
    return transaction;
  }
}
