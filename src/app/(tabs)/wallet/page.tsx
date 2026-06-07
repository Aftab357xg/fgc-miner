"use client"

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wallet, ArrowUpRight, ArrowDownLeft, ShieldCheck, ExternalLink, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function WalletPage() {
  const [connected, setConnected] = useState(false);
  const { toast } = useToast();

  const handleConnect = () => {
    setConnected(true);
    toast({
      title: "Wallet Connected",
      description: "Successfully linked your TON wallet.",
    });
  };

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      <header className="space-y-1">
        <h1 className="text-3xl font-headline font-bold text-primary uppercase tracking-tighter">Forge Wallet</h1>
        <p className="text-sm text-muted-foreground">Manage your TON assets and transactions.</p>
      </header>

      <Card className="bg-primary border-none shadow-[0_10px_30px_rgba(255,215,0,0.2)] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Wallet size={120} className="text-primary-foreground" />
        </div>
        <CardContent className="p-6 space-y-6 relative z-10">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-primary-foreground/70">Total Balance</span>
              <div className="text-4xl font-headline font-black text-primary-foreground">5.25 <span className="text-lg">TON</span></div>
              <div className="text-xs text-primary-foreground/60 font-medium">≈ $24.12 USD</div>
            </div>
            <div className="bg-primary-foreground/20 p-2 rounded-xl text-primary-foreground">
              <RefreshCw size={20} />
            </div>
          </div>
          
          <div className="flex gap-4">
            <Button className="flex-1 bg-primary-foreground text-primary font-bold h-10 gap-2 rounded-xl">
              <ArrowUpRight size={18} />
              Send
            </Button>
            <Button className="flex-1 bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground font-bold h-10 gap-2 border-none rounded-xl">
              <ArrowDownLeft size={18} />
              Receive
            </Button>
          </div>
        </CardContent>
      </Card>

      {!connected ? (
        <Card className="bg-secondary/30 border-dashed border-primary/30">
          <CardContent className="p-6 text-center space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <ShieldCheck size={32} />
            </div>
            <div className="space-y-1">
              <h3 className="font-headline font-bold text-lg">Connect TON Wallet</h3>
              <p className="text-xs text-muted-foreground">Connect your wallet to sign transactions and withdraw earnings.</p>
            </div>
            <Button onClick={handleConnect} className="w-full bg-primary text-primary-foreground font-bold h-12 uppercase tracking-widest">
              Connect TON Connect
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-secondary/20 border-primary/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center justify-between">
              Connected Wallet
              <span className="text-primary flex items-center gap-1 font-bold">
                <ShieldCheck size={12} />
                SECURE
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                TQ
              </div>
              <div>
                <div className="text-sm font-headline font-bold">TQu7...8Z4p</div>
                <div className="text-[10px] text-muted-foreground">TON Blockchain Mainnet</div>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
              <ExternalLink size={18} />
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        <h2 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Recent Transactions</h2>
        <div className="space-y-2">
          {[1, 2].map((i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-secondary/10 rounded-xl border border-primary/5">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${i === 1 ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'}`}>
                  {i === 1 ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                </div>
                <div>
                  <div className="text-sm font-bold font-headline">{i === 1 ? 'Claimed Rewards' : 'Upgrade Purchase'}</div>
                  <div className="text-[10px] text-muted-foreground">Oct 24, 2023 • 14:22</div>
                </div>
              </div>
              <div className={`text-sm font-black font-headline ${i === 1 ? 'text-primary' : 'text-accent'}`}>
                {i === 1 ? '+1.24 TON' : '-2.00 TON'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
