
"use client"

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wallet, ArrowUpRight, ArrowDownLeft, ShieldCheck, ExternalLink, RefreshCw, Loader2 } from "lucide-react";
import { useTonConnectUI, useTonWallet, useTonAddress } from '@tonconnect/ui-react';

export default function WalletPage() {
  const [tonConnectUI] = useTonConnectUI();
  const wallet = useTonWallet();
  const userAddress = useTonAddress();
  const [balance, setBalance] = useState<string>("0.0000");
  const [loading, setLoading] = useState(false);

  const fetchBalance = useCallback(async (address: string) => {
    if (!address) return;
    setLoading(true);
    try {
      // Fetching from a public TON API (TONCenter)
      const response = await fetch(`https://toncenter.com/api/v2/getAddressInformation?address=${address}`);
      const data = await response.json();
      if (data.ok) {
        // Balance is in nanotons (10^9)
        const nanoBalance = parseInt(data.result.balance);
        setBalance((nanoBalance / 1000000000).toFixed(4));
      }
    } catch (error) {
      console.error("Failed to fetch balance", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (userAddress) {
      fetchBalance(userAddress);
    } else {
      setBalance("0.0000");
    }
  }, [userAddress, fetchBalance]);

  const handleConnect = async () => {
    if (wallet) {
      await tonConnectUI.disconnect();
    } else {
      await tonConnectUI.openModal();
    }
  };

  const truncateAddress = (addr: string) => {
    if (!addr) return "";
    return `${addr.slice(0, 6)}...${addr.slice(-6)}`;
  };

  if (!wallet) {
    return (
      <div className="p-4 space-y-6 max-w-md mx-auto">
        <header className="space-y-1">
          <h1 className="text-3xl font-headline font-bold text-primary uppercase tracking-tighter">Forge Wallet</h1>
          <p className="text-sm text-muted-foreground">Secure your earnings on the TON blockchain.</p>
        </header>

        <Card className="bg-secondary/30 border-dashed border-primary/30">
          <CardContent className="p-8 text-center space-y-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <Wallet size={40} />
            </div>
            <div className="space-y-2">
              <h3 className="font-headline font-bold text-xl">Connect Wallet</h3>
              <p className="text-sm text-muted-foreground">Link your TON wallet to withdraw your mining profits and manage your on-chain assets.</p>
            </div>
            <Button onClick={handleConnect} className="w-full bg-primary text-primary-foreground font-black h-14 uppercase tracking-widest text-lg shadow-[0_4px_20px_rgba(255,215,0,0.3)]">
              Connect TON Connect
            </Button>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Supported: Tonkeeper, MyTonWallet, OpenMask</p>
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

      <Card className="bg-primary border-none shadow-[0_10px_40px_rgba(255,215,0,0.25)] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Wallet size={140} className="text-primary-foreground" />
        </div>
        <CardContent className="p-6 space-y-6 relative z-10">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-primary-foreground/80">TON Network Balance</span>
              <div className="text-5xl font-headline font-black text-primary-foreground flex items-baseline gap-2">
                {loading ? <Loader2 className="animate-spin w-8 h-8" /> : balance} 
                <span className="text-xl opacity-80 uppercase">TON</span>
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
            <Button className="flex-1 bg-primary-foreground text-primary font-black h-12 gap-2 rounded-xl uppercase tracking-wider">
              <ArrowUpRight size={20} />
              Send
            </Button>
            <Button className="flex-1 bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground font-black h-12 gap-2 border-none rounded-xl uppercase tracking-wider">
              <ArrowDownLeft size={20} />
              Receive
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-secondary/20 border-primary/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center justify-between">
            Connection Details
            <span className="text-primary flex items-center gap-1 font-bold">
              <ShieldCheck size={12} />
              SECURE
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-black text-lg border border-primary/20">
              {wallet.device.appName.slice(0, 1).toUpperCase()}
            </div>
            <div>
              <div className="text-sm font-headline font-bold tracking-tight">{truncateAddress(userAddress)}</div>
              <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{wallet.device.appName} Wallet</div>
            </div>
          </div>
          <div className="flex gap-1">
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-muted-foreground hover:text-primary h-10 w-10" 
              onClick={() => window.open(`https://tonviewer.com/${userAddress}`, '_blank')}
            >
              <ExternalLink size={20} />
            </Button>
            <Button 
              variant="ghost" 
              onClick={handleConnect}
              className="text-destructive hover:text-destructive hover:bg-destructive/10 text-[10px] font-black uppercase tracking-widest px-3 h-10"
            >
              Disconnect
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="p-8 text-center space-y-2">
        <p className="text-xs text-muted-foreground/60 italic font-medium">
          On-chain transactions will appear here once verified.
        </p>
        <div className="flex justify-center gap-1">
          <div className="w-1 h-1 rounded-full bg-primary/20" />
          <div className="w-1 h-1 rounded-full bg-primary/20" />
          <div className="w-1 h-1 rounded-full bg-primary/20" />
        </div>
      </div>
    </div>
  );
}
