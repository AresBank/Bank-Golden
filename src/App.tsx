/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useLedger } from './hooks/useLedger';
import { Currency, TransactionType } from './lib/ledger';
import { BalanceCard } from './components/BalanceCard';
import { LedgerTable } from './components/LedgerTable';
import { TransferConsole } from './components/TransferConsole';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  ShieldCheck, 
  Search, 
  Bell, 
  User, 
  LayoutDashboard, 
  ArrowLeftRight, 
  CreditCard, 
  Settings,
  Cpu,
  BarChart3,
  LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function App() {
  const { history, balances, transfer } = useLedger();

  return (
    <div className="bg-[#050505] text-white font-sans w-full min-h-screen p-8 flex flex-col overflow-hidden">
      {/* Top Navigation / Header */}
      <header className="flex justify-between items-center mb-8 border-b border-[#D4AF37]/20 pb-6 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#D4AF37] rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.3)]">
            <Building2 className="text-black" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight uppercase text-[#D4AF37] font-heading">GoldPayments AI</h1>
            <p className="text-[10px] text-white/50 tracking-[0.3em] uppercase">Core Engine v2.0 • Production Mode</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center space-x-4 bg-white/5 px-4 py-2 rounded-2xl border border-white/5">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[9px] font-bold text-white/60 tracking-widest uppercase">System Sync: Real-time</span>
            </div>
            <Separator orientation="vertical" className="h-4 bg-white/10" />
            <div className="flex items-center space-x-2">
              <ShieldCheck className="text-primary/60" size={14} />
              <span className="text-[9px] font-bold text-white/60 tracking-widest uppercase">AES-256 Verified</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-white/40 uppercase tracking-widest leading-none mb-1">Lead Architect</p>
            <p className="text-sm font-medium tracking-tight">Oscar Bueno</p>
          </div>
          <div className="h-10 w-10 rounded-full border border-[#D4AF37]/40 p-1">
            <div className="h-full w-full rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F9E29B] flex items-center justify-center">
              <User size={18} className="text-black" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard Bento Grid */}
      <div className="grid grid-cols-12 grid-rows-6 gap-4 flex-grow overflow-hidden">
        
        {/* Global Treasury Balance Card (Large) */}
        <BalanceCard label="Institutional Treasury Reserve" amount={balances.MXN} currency={Currency.MXN} />

        {/* Status Indicator Card */}
        <div className="col-span-4 row-span-2 bento-card from-[#121212] to-[#050505] justify-between">
          <div className="flex justify-between items-start">
            <div className="px-3 py-1 bg-green-500/10 border border-green-500/50 rounded-full flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
              <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Engine Active</span>
            </div>
            <span className="text-white/20 text-[10px] uppercase tracking-widest">Uptime: 100%</span>
          </div>
          <div>
            <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] mb-2 font-bold ml-1">Primary CLABE (MXN)</p>
            <p className="font-mono text-base tracking-[0.2em] text-[#D4AF37] bg-white/5 p-4 rounded-2xl border border-white/5">
              0121 8000 4512 3456 78
            </p>
            <p className="text-[10px] text-white/20 mt-3 uppercase tracking-widest text-center">BBVA • Puebla • Corporate Treasury</p>
          </div>
        </div>

        {/* Recent Ledger Entries */}
        <LedgerTable transactions={history} />

        {/* Exchange & Transfers (Intelligent) */}
        <div className="col-span-4 row-span-4 grid grid-rows-2 gap-4 h-full">
           <TransferConsole onTransfer={transfer} />
           
           <div className="bento-card bento-card-gold justify-center">
             <h3 className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-6 flex items-center">
               <Cpu size={14} className="mr-2 text-primary" />
               AI Market Analysis
             </h3>
             <div className="flex items-center justify-between mb-8">
               <span className="text-2xl font-light tracking-tighter">1.00 <span className="text-[10px] text-white/40 uppercase">USD</span></span>
               <div className="h-[1px] flex-1 mx-4 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent"></div>
               <span className="text-2xl font-light tracking-tighter text-[#D4AF37]">18.24 <span className="text-[10px] text-white/40 uppercase">MXN</span></span>
             </div>
             <p className="text-[10px] text-primary/80 italic text-center mb-6 px-4">
               "Spread analysis indicates high liquidity window for international disbursement."
             </p>
             <div className="grid grid-cols-2 gap-3">
               <div className="bg-white/5 p-3 rounded-2xl border border-white/5 flex flex-col items-center">
                 <p className="text-[8px] text-white/40 uppercase tracking-widest mb-1">SWIFT NODE</p>
                 <p className="text-[10px] text-primary font-bold">READY</p>
               </div>
               <div className="bg-white/5 p-3 rounded-2xl border border-white/5 flex flex-col items-center">
                 <p className="text-[8px] text-white/40 uppercase tracking-widest mb-1">SPEI NODE</p>
                 <p className="text-[10px] text-primary font-bold">READY</p>
               </div>
             </div>
           </div>
        </div>

        {/* Secondary USD Reserve */}
        <BalanceCard label="Reserve Treasury" amount={balances.USD} currency={Currency.USD} />

        {/* Infrastructure Stats */}
        <div className="col-span-7 row-span-2 bento-card">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/60">Ecosystem Connectivity</h3>
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.3)]"></div>
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.3)]"></div>
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.3)]"></div>
            </div>
          </div>
          <div className="flex justify-between flex-1 items-center">
            <div className="text-center px-8 border-r border-white/10">
              <p className="text-xl font-mono gold-gradient-text font-bold">PLAID</p>
              <p className="text-[9px] text-white/40 uppercase tracking-[0.2em] mt-1">Sovereign Link</p>
            </div>
            <div className="text-center px-8 border-r border-white/10">
              <p className="text-xl font-mono gold-gradient-text font-bold">SUPABASE</p>
              <p className="text-[9px] text-white/40 uppercase tracking-[0.2em] mt-1">Vault Persistence</p>
            </div>
            <div className="text-center px-8">
              <p className="text-xl font-mono gold-gradient-text font-bold">BELVO</p>
              <p className="text-[9px] text-white/40 uppercase tracking-[0.2em] mt-1">Open Bank API</p>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-white/5 flex justify-between">
            <span className="text-[9px] text-white/30 uppercase tracking-widest">PostgreSQL Ledger Cluster</span>
            <span className="text-[9px] text-[#D4AF37] uppercase tracking-widest font-bold">@db.Decimal(20,2) Absolute Precision</span>
          </div>
        </div>

      </div>

      {/* Footer Bar */}
      <footer className="mt-8 flex justify-between items-center text-[10px] text-white/20 uppercase tracking-[0.3em] shrink-0 border-t border-white/5 pt-6">
        <div>© 2026 GoldPayments • Institutional Property of Oscar Bueno</div>
        <div className="flex gap-8">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary/40" />
            <span>Vercel Edge Runtime</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary/40" />
            <span className="text-[#D4AF37]">Node.js High Precision Mode</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
