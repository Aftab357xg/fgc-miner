
"use client"

import { useMining } from '@/hooks/use-mining';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Zap, Coins, Clock, Loader2, ArrowUpRight } from 'lucide-react';
import { AIAdvisor } from '@/components/home/AIAdvisor';
import { useEffect, useState } from 'react';
import { useUser } from '@/firebase';

export default function HomePage() {
  const { user } = useUser();
  const { stats, nextClaimTime, claim, loading } = useMining();
  const [timeLeft, setTimeLeft] = useState("");
  const [claimProgress, setClaimProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      const diff = nextClaimTime - now;
      
      if (diff <= 0) {
        setTimeLeft("Ready to Claim");
        setClaimProgress(100);
      } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
        
        const total = 4 * 60 * 60 * 1000;
        const elapsed = total - diff;
        setClaimProgress(Math.max(0, Math.min(100, (elapsed / total) * 100)));
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [nextClaimTime]);

  if (loading && !stats.miningPower) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] gap-4">
        <Loader2 className="animate-spin text-primary" size={48} />
        <p className="text-muted-foreground font-headline uppercase tracking-widest text-xs">Syncing with blockchain...</p>
      </div>
    );
  }

  // Calculate daily output for display
  const dailyOutput = Math.floor(stats.miningPower * 24);

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      {/* User Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-headline font-bold text-primary tracking-tighter uppercase">TONForge</h1>
          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Active ID: {user?.uid.slice(0, 8)}...</p>
        </div>
        <div className="bg-primary/10 border border-primary/20 px-3 py-1 rounded-full flex items-center gap-2">
          <Coins size={14} className="text-primary" />
          <span className="font-headline font-bold text-sm">{Math.floor(stats.tonBalance).toLocaleString()} FGC</span>
        </div>
      </div>

      {/* Main Hash Engine Visual */}
      <div className="relative aspect-square flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-4 border-primary/10 border-t-primary border-r-primary/50 animate-spin" style={{ animationDuration: '3s' }} />
        <div className="absolute inset-8 rounded-full border-2 border-primary/5 border-b-primary/30 animate-spin" style={{ animationDuration: '6s', animationDirection: 'reverse' }} />
        
        <div className="text-center z-10 space-y-2">
          <div className="flex items-center justify-center gap-2 text-muted-foreground uppercase text-[10px] tracking-widest font-bold">
            <Zap size={12} className="text-primary fill-primary" />
            Current Yield
          </div>
          <div className="text-6xl font-headline font-black text-primary drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]">
            {dailyOutput}
          </div>
          <div className="text-xs text-muted-foreground uppercase font-bold tracking-widest">FGC / Day</div>
        </div>
      </div>

      {/* Mining Progress Stats */}
      <Card className="bg-secondary/30 border-primary/10">
        <CardContent className="p-4 space-y-4">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Accumulated Rewards</span>
              <div className="text-xl font-headline font-bold text-foreground">
                {stats.pendingRewards.toFixed(2)} <span className="text-xs text-primary font-normal">FGC</span>
              </div>
            </div>
            <div className="text-right space-y-1">
              <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Claim Available In</span>
              <div className="text-sm font-headline font-medium text-primary flex items-center gap-1">
                <Clock size={14} />
                {timeLeft}
              </div>
            </div>
          </div>
          <Progress value={claimProgress} className="h-2 bg-primary/10" />
          <Button 
            onClick={claim} 
            disabled={Date.now() < nextClaimTime || stats.pendingRewards <= 0}
            className="w-full bg-primary text-primary-foreground font-black uppercase tracking-widest h-12 shadow-[0_4px_20px_rgba(255,215,0,0.3)] disabled:opacity-50 disabled:bg-muted"
          >
            {Date.now() < nextClaimTime ? "Mining Engine Active" : "Claim Rewards"}
          </Button>
        </CardContent>
      </Card>

      <AIAdvisor currentPower={stats.miningPower} balance={stats.tonBalance} />
      
      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-secondary/20 border-primary/5">
          <CardContent className="p-4">
            <div className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Total Mined</div>
            <div className="font-headline font-bold text-lg">{Math.floor(stats.totalMined).toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="bg-secondary/20 border-primary/5">
          <CardContent className="p-4">
            <div className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Status</div>
            <div className="font-headline font-bold text-lg text-emerald-500 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              ONLINE
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
