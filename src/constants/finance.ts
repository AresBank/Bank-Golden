import { Decimal } from 'decimal.js';

export const GOLD_PAYMENTS_IDENTITY = {
  owner: "Oscar Bueno",
  role: "GoldPayments AI Core Engine",
  entity: "Global Fintech Institution"
};

export const INITIAL_TREASURY = {
  MXN: new Decimal("1000000000000.00"), // 1 Trillion
  USD: new Decimal("50000000000.00")   // 50 Billion
};

export const CORPORATE_ACCOUNTS = {
  MXN: {
    clabe: "012180004512345678",
    bank: "012 BBVA",
    region: "180 Puebla",
    account: "00451234567"
  },
  USD: {
    aba: "122400024",
    account: "9876543210",
    swift: "PYTM0123456"
  }
};

export const LEDGER_RULES = {
  startYear: 2016,
  endYear: 2026,
  precision: 2,
  maxAmount: new Decimal("1000000000000000.00") // 1 Quadrillion safe limit
};
