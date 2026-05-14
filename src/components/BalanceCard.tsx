import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Currency } from '../lib/ledger';
import { Decimal } from 'decimal.js';
import { TrendingUp, TrendingDown, Globe } from 'lucide-react';

interface BalanceCardProps {
  amount: Decimal;
  currency: Currency;
  label: string;
}

export function BalanceCard({ amount, currency, label }: BalanceCardProps) {
  const isMXN = currency === Currency.MXN;

  return (
    <div className={`bento-card ${isMXN ? 'bento-card-gold col-span-8 row-span-2' : 'col-span-4 row-span-2'}`}>
      <div className="absolute top-0 right-0 p-8 opacity-5 transition-opacity">
        {isMXN ? <TrendingUp size={120} /> : <Globe size={120} />}
      </div>
      
      <p className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase mb-6">{label}</p>
      
      <div className="flex justify-between items-end mt-auto">
        <div>
          <p className="text-[10px] text-white/40 uppercase mb-1">Settled Balance {currency}</p>
          <h2 className={`${isMXN ? 'text-5xl' : 'text-3xl'} font-light tracking-tighter gold-gradient-text`}>
            ${amount.toNumber().toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h2>
        </div>
        {!isMXN && (
          <div className="text-right">
            <Badge variant="outline" className="border-primary/20 text-primary/60 font-mono text-[9px] uppercase tracking-widest">
              SWIFT Ready
            </Badge>
          </div>
        )}
      </div>
    </div>
  );
}
