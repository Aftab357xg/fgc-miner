
"use client"

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Wallet, ArrowUpRight, ArrowDownLeft, ShieldCheck, ExternalLink, RefreshCw, Loader2, AlertCircle, Coins, ArrowRightLeft } from "lucide-react";
import { useTonConnectUI, useTonWallet, useTonAddress } from '@tonconnect/ui-react';
import { useToast } from '@/hooks/use-toast';
import { useMining } from '@/hooks/use-mining';
import { FGC_TO_TON_RATE, MIN_WITHDRAWAL_FGC, DAILY_WITHDRAWAL_LIMIT_TON } from '@/lib/constants';

export default function WalletPage() {
  const [tonConnectUI] = useTonConnectUI();
  const wallet = useTonWallet();
  const userAddress = useTonAddress();
  const { toast } = useToast();
  const { stats, withdraw } = useMining();
  
  const [balance, setBalance] = useState<string>("0.0000");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Withdrawal State
  const [withdrawAmount, setWithdrawAmount] = useState<string>("");
  const [isWithdrawing, setIsWithdrawing] = useState(false);

  const fetchBalance = useCallback(async (address: string) => {
    if (!address) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://toncenter.com/api/v2/getAddressInformation?address=${address}`);
      const data = await response.json();
      
      if (data.ok) {
        const nanoBalance = parseInt(data.result.balance);
        const actualBalance = (nanoBalance / 1000000000).toFixed(4);
        setBalance(actualBalance);
      } else {
        throw new Error(data.error || "Failed to fetch balance");
      }
    } catch (err) {
      setError("Sync failed. Check connection.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (userAddress) {
      fetchBalance(userAddress);
    } else {
      setBalance("0.0000");
      setError(null);
    }
  }, [userAddress, fetchBalance]);

  const handleConnect = async () => {
    try {
      if (wallet) {
        await tonConnectUI.disconnect();
      } else {
        await tonConnectUI.openModal();
      }
    } catch (err) {
      toast({
        title: "Connection Error",
        description: "Could not initiate wallet connection flow.",
        variant: "destructive"
      });
    }
  };

  const handleWithdraw = async () => {
    if (!wallet || !userAddress) return;
    const amount = parseFloat(withdrawAmount);
    if (isNaN(amount) || amount < MIN_WITHDRAWAL_FGC) {
      toast({
        title: "Invalid Amount",
        description: `Minimum withdrawal is ${MIN_WITHDRAWAL_FGC} FGC.`,
        variant: "destructive"
      });
      return;
    }

    setIsWithdrawing(true);
    const result = await withdraw(amount, userAddress);
    setIsWithdrawing(false);

    if (result.success) {
      toast({
        title: "Success",
        description: result.message,
      });
      setWithdrawAmount("");
    } else {
      toast({
        title: "Withdrawal Failed",
        description: result.message,
        variant: "destructive"
      });
    }
  };

  const truncateAddress = (addr: string) => {
    if (!addr) return "";
    return `${addr.slice(0, 6)}...${addr.slice(-6)}`;
  };

  const tonPreview = (parseFloat(withdrawAmount) || 0) * FGC_TO_TON_RATE;
  const dailyLimitProgress = ((stats.dailyWithdrawalTON || 0) / DAILY_WITHDRAWAL_LIMIT_TON) * 100;

  if (!wallet) {
    return (
      <div className="p-4 space-y-6 max-w-md mx-auto">
        <header className="space-y-1">
          <h1 className="text-3xl font-headline font-bold text-primary uppercase tracking-tighter">Forge Wallet</h1>
          <p className="text-sm text-muted-foreground">Secure your earnings on the TON blockchain.</p>
        </header>

        <Card className="bg-secondary/30 border-dashed border-primary/30 mt-8">
          <CardContent className="p-8 text-center space-y-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <Wallet size={40} />
            </div>
            <div className="space-y-2">
              <h3 className="font-headline font-bold text-xl">Connect Your Wallet</h3>
              <p className="text-sm text-muted-foreground">Link Tonkeeper or MyTonWallet to enable withdrawals.</p>
            </div>
            <Button 
              onClick={handleConnect} 
              className="w-full bg-primary text-primary-foreground font-black h-14 uppercase tracking-widest text-lg shadow-[0_4px_20px_rgba(255,215,0,0.3)]"
            >
              Connect Wallet
            </Button>
            <div className="pt-2">
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Official TON Connect Flow</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      <header className="space-y-1">
        <h1 className="text-3xl font-headline font-bold text-primary uppercase tracking-tighter">Forge Wallet</h1>
        <p className="text-sm text-muted-foreground">Manage your real TON assets on-chain.</p>
      </header>

      {/* TON Assets Card */}
      <Card className="bg-primary border-none shadow-[0_10px_40px_rgba(255,215,0,0.25)] relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Wallet size={140} className="text-primary-foreground" />
        </div>
        <CardContent className="p-6 space-y-6 relative z-10">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-primary-foreground/80">Blockchain Balance</span>
              <div className="text-5xl font-headline font-black text-primary-foreground flex items-baseline gap-2">
                {loading ? <Loader2 className="animate-spin w-8 h-8" /> : balance} 
                <span className="text-xl opacity-80 uppercase">TON</span>
              </div>
            </div>
            <button 
              onClick={() => fetchBalance(userAddress)} 
              disabled={loading}
              className="bg-primary-foreground/20 p-2 rounded-xl text-primary-foreground hover:bg-primary-foreground/30 transition-all"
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

      {/* Withdrawal Section */}
      <Card className="bg-secondary/30 border-primary/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-2">
            <ArrowRightLeft size={14} />
            Withdraw FGC to TON
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1">
              <span>Enter FGC Amount</span>
              <span>Min: {MIN_WITHDRAWAL_FGC.toLocaleString()}</span>
            </div>
            <div className="relative">
              <Input 
                type="number" 
                placeholder="0" 
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                className="bg-background/50 border-primary/20 h-12 font-headline font-bold pr-12"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-primary">FGC</div>
            </div>
          </div>

          <div className="bg-primary/5 rounded-lg p-3 border border-primary/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Coins size={16} className="text-primary" />
              <div className="text-[10px] font-bold uppercase tracking-widest">You receive</div>
            </div>
            <div className="text-right">
              <div className="text-lg font-headline font-black text-primary">
                {tonPreview.toFixed(4)} <span className="text-xs font-normal">TON</span>
              </div>
              <div className="text-[8px] text-muted-foreground font-bold uppercase">Rate: 1M FGC = 1 TON</div>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
              <span className="text-muted-foreground">Daily Limit (5 TON)</span>
              <span className="text-primary">{stats.dailyWithdrawalTON?.toFixed(2) || '0.00'} / {DAILY_WITHDRAWAL_LIMIT_TON} TON</span>
            </div>
            <Progress value={dailyLimitProgress} className="h-1.5 bg-primary/10" />
          </div>
        </CardContent>
        <CardFooter>
          <Button 
            onClick={handleWithdraw}
            disabled={isWithdrawing || !withdrawAmount || parseFloat(withdrawAmount) < MIN_WITHDRAWAL_FGC}
            className="w-full bg-primary text-primary-foreground font-black uppercase tracking-widest h-12"
          >
            {isWithdrawing ? <Loader2 className="animate-spin" /> : "Request Withdrawal"}
          </Button>
        </CardFooter>
      </Card>

      {/* Connection Info */}
      <Card className="bg-secondary/20 border-primary/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center justify-between">
            Connection Info
            <span className="text-emerald-500 flex items-center gap-1 font-bold">
              <ShieldCheck size={12} />
              VERIFIED
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-black text-lg border border-primary/20">
              {wallet.device.appName?.slice(0, 1).toUpperCase() || 'W'}
            </div>
            <div>
              <div className="text-sm font-headline font-bold tracking-tight">{truncateAddress(userAddress)}</div>
              <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">
                {wallet.device.appName || "TON"} Wallet
              </div>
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
      
      {error && (
        <div className="flex items-center gap-2 text-xs font-bold text-destructive bg-destructive/10 p-3 rounded-lg border border-destructive/20">
          <AlertCircle size={14} />
          {error}
        </div>
      )}
    </div>
  );
}
