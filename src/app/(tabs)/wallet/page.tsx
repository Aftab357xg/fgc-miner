
"use client"

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wallet, ArrowUpRight, ArrowDownLeft, ShieldCheck, ExternalLink, RefreshCw, Loader2 } from "lucide-react";
import { useTonConnectUI, useTonWallet, useTonAddress } from '@tonconnect/ui-react';

export default function WalletPage() {
  const [tonConnectUI] = useTonConnectUI();
  const wallet = useTonWallet();
  const userAddress = useTonAddress();
  const [balance, setBalance] = useState<string>("0.00");
  const [loading, setLoading] = useState(false);

  const fetchBalance = async (address: string) => {
    if (!address) return;
    setLoading(true);
    try {
      // Fetching from a public TON API
      const response = await fetch(`https://toncenter.com/api/v2/getAddressInformation?address=${address}`);
      const data = await response.json();
      if (data.ok) {
        // Balance is in nanotons
        const nanoBalance = parseInt(data.result.balance);
        setBalance((nanoBalance / 1000000000).toFixed(4));
      }
    } catch (error) {
      console.error("Failed to fetch balance", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userAddress) {
      fetchBalance(userAddress);
    }
  }, [userAddress]);

  const handleConnect = async () => {
    if (wallet) {
      await tonConnectUI.disconnect();
    } else {
      await tonConnectUI.openModal();
    }
  };

  const truncateAddress = (addr: string) => {
    return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
  };

  if (!wallet) {
    return (
      <div className="p-4 space-y-6 max-w-md mx-auto">
        <header className="space-y-1">
          <h1 className="text-3xl font-headline font-bold text-primary uppercase tracking-tighter">Forge Wallet</h1>
          <p className="text-sm text-muted-foreground">Manage your TON assets and transactions.</p>
        </header>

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
      </div>
    );
  }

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
              <span className="text-[10px] font-black uppercase tracking-widest text-primary-foreground/70">On-Chain Balance</span>
              <div className="text-4xl font-headline font-black text-primary-foreground">
                {loading ? <Loader2 className="animate-spin inline mr-2" /> : balance} 
                <span className="text-lg"> TON</span>
              </div>
            </div>
            <button 
              onClick={() => fetchBalance(userAddress)} 
              disabled={loading}
              className="bg-primary-foreground/20 p-2 rounded-xl text-primary-foreground hover:bg-primary-foreground/30 transition-colors"
            >
              <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
            </button>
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
              {wallet.device.appName.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="text-sm font-headline font-bold">{truncateAddress(userAddress)}</div>
              <div className="text-[10px] text-muted-foreground">{wallet.device.appName} Wallet</div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary" onClick={() => window.open(`https://tonviewer.com/${userAddress}`, '_blank')}>
              <ExternalLink size={18} />
            </Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground text-[10px] font-bold uppercase" onClick={handleConnect}>
              Disconnect
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="p-4 text-center">
        <p className="text-xs text-muted-foreground italic">
          Transactions will appear once you start making on-chain transfers.
        </p>
      </div>
    </div>
  );
}
