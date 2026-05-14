import { useState, useCallback, useEffect } from 'react';
import { LedgerEngine, Transaction, Currency, TransactionType } from '../lib/ledger';
import { Decimal } from 'decimal.js';

export function useLedger() {
  const engine = LedgerEngine.getInstance();
  const [history, setHistory] = useState<Transaction[]>([]);
  const [balances, setBalances] = useState({
    MXN: new Decimal(0),
    USD: new Decimal(0)
  });

  const refresh = useCallback(() => {
    setHistory(engine.getHistory());
    setBalances({
      MXN: engine.getBalance(Currency.MXN),
      USD: engine.getBalance(Currency.USD)
    });
  }, [engine]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const transfer = async (amount: string, currency: Currency, description: string, type: TransactionType = TransactionType.DEBIT) => {
    try {
      await engine.executeTransfer(new Decimal(amount), currency, description, type);
      refresh();
    } catch (error) {
      throw error;
    }
  };

  return { history, balances, transfer };
}
