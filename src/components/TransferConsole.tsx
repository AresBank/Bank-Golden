import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Currency, TransactionType } from '../lib/ledger';
import { ArrowRightLeft, Send, History } from 'lucide-react';

interface TransferConsoleProps {
  onTransfer: (amount: string, currency: Currency, description: string, type: TransactionType) => Promise<void>;
}

export function TransferConsole({ onTransfer }: TransferConsoleProps) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [currency, setCurrency] = useState<Currency>(Currency.MXN);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description) return;
    
    setLoading(true);
    try {
      await onTransfer(amount, currency, description, TransactionType.DEBIT);
      setAmount('');
      setDescription('');
    } catch (error) {
      alert(error instanceof Error ? error.message : "Liquidity Failure");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bento-card bento-card-gold h-full">
      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary mb-6 flex items-center">
        <ArrowRightLeft size={16} className="mr-2" />
        Liquidity Command Console
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-6 flex flex-col flex-1">
        <div className="space-y-4">
          <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5">
            <button
              type="button"
              onClick={() => setCurrency(Currency.MXN)}
              className={`flex-1 py-3 text-[10px] font-bold rounded-xl transition-all uppercase tracking-widest ${currency === Currency.MXN ? 'bg-primary text-black' : 'text-white/40 hover:text-white'}`}
            >
              MXN Asset
            </button>
            <button
              type="button"
              onClick={() => setCurrency(Currency.USD)}
              className={`flex-1 py-3 text-[10px] font-bold rounded-xl transition-all uppercase tracking-widest ${currency === Currency.USD ? 'bg-primary text-black' : 'text-white/40 hover:text-white'}`}
            >
              USD Asset
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-[9px] text-white/40 uppercase tracking-widest ml-1">Precision Volume</p>
            <Input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-white/5 border-white/5 focus:border-primary/40 text-primary font-mono text-xl h-14 rounded-2xl px-6"
            />
          </div>

          <div className="space-y-2">
            <p className="text-[9px] text-white/40 uppercase tracking-widest ml-1">Audit Reference</p>
            <Input
              placeholder="Consolidated Dividend..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-white/5 border-white/5 focus:border-primary/40 h-12 rounded-xl text-xs"
            />
          </div>
        </div>

        <Button 
          disabled={loading}
          className="w-full mt-auto bg-primary hover:bg-primary/90 text-black font-black tracking-[0.2em] uppercase text-[10px] h-14 rounded-2xl shadow-[0_0_30px_rgba(212,175,55,0.15)]"
        >
          {loading ? "AUTHENTICATING..." : "EXECUTE SETTLEMENT"}
        </Button>
      </form>
    </div>
  );
}
