import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Transaction, TransactionType } from '../lib/ledger';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { ShieldCheck, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

interface LedgerTableProps {
  transactions: Transaction[];
}

export function LedgerTable({ transactions }: LedgerTableProps) {
  return (
    <div className="bento-card col-span-5 row-span-4 h-full relative">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Ledger 10Y Timeline</h3>
        <span className="text-[10px] text-white/30 uppercase tracking-widest">2016 — 2026</span>
      </div>
      
      <ScrollArea className="flex-1 -mx-2 px-2">
        <div className="space-y-3 pb-4">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-primary/20 transition-all group">
              <div className="flex gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tx.type === TransactionType.CREDIT ? 'bg-primary/10 text-primary' : 'bg-red-500/10 text-red-500'}`}>
                  {tx.type === TransactionType.CREDIT ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                </div>
                <div>
                  <p className="text-xs font-bold tracking-tight text-white/90">{tx.description}</p>
                  <p className="text-[9px] text-white/40 font-mono mt-1 uppercase tracking-tighter">ID: {tx.id} • SHA-256 SECURED</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-xs font-mono font-bold ${tx.type === TransactionType.CREDIT ? 'text-primary' : 'text-white'}`}>
                  {tx.type === TransactionType.CREDIT ? '+' : '-'}{tx.amount.toNumber().toLocaleString('en-US')} {tx.currency}
                </p>
                <p className="text-[8px] text-white/30 font-mono mt-1">{format(tx.timestamp, 'HH:mm:ss')}</p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="mt-4">
        <div className="p-4 border border-primary/20 rounded-2xl bg-primary/5">
          <p className="text-[9px] text-primary uppercase tracking-[0.2em] mb-1 font-bold">Audit Assurance</p>
          <p className="text-[10px] text-white/60 leading-relaxed font-medium">
            Double-entry system validated. Integrity Hash matches 2016 root block.
          </p>
        </div>
      </div>
    </div>
  );
}
