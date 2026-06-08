"use client"

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Medal, Star, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Leader = {
  rank: number;
  name: string;
  earned: string;
  growth: string;
  positive: boolean;
  avatar: string;
};

const LEADERBOARD_DATA: Record<string, Leader[]> = {
  daily: [
    { rank: 1, name: 'ForgeKing_77', earned: '12,500', growth: '+5.2%', positive: true, avatar: 'https://picsum.photos/seed/p1/100/100' },
    { rank: 2, name: 'TonMinerPRO', earned: '9,850', growth: '+3.1%', positive: true, avatar: 'https://picsum.photos/seed/p2/100/100' },
    { rank: 3, name: 'Satoshi_N', earned: '8,420', growth: '+1.2%', positive: true, avatar: 'https://picsum.photos/seed/p3/100/100' },
    { rank: 4, name: 'CryptoHunter', earned: '7,100', growth: '-0.5%', positive: false, avatar: 'https://picsum.photos/seed/p4/100/100' },
    { rank: 5, name: 'GeminiX', earned: '6,505', growth: '+0.8%', positive: true, avatar: 'https://picsum.photos/seed/p5/100/100' },
  ],
  weekly: [
    { rank: 1, name: 'ForgeKing_77', earned: '85,400', growth: '+12.5%', positive: true, avatar: 'https://picsum.photos/seed/p1/100/100' },
    { rank: 2, name: 'TonMinerPRO', earned: '72,100', growth: '+8.4%', positive: true, avatar: 'https://picsum.photos/seed/p2/100/100' },
    { rank: 3, name: 'Satoshi_N', earned: '64,200', growth: '+5.2%', positive: true, avatar: 'https://picsum.photos/seed/p3/100/100' },
    { rank: 4, name: 'CryptoHunter', earned: '45,000', growth: '+2.1%', positive: true, avatar: 'https://picsum.photos/seed/p4/100/100' },
    { rank: 5, name: 'GeminiX', earned: '38,500', growth: '-1.4%', positive: false, avatar: 'https://picsum.photos/seed/p5/100/100' },
  ],
  alltime: [
    { rank: 1, name: 'ForgeKing_77', earned: '1,250,000', growth: '+240%', positive: true, avatar: 'https://picsum.photos/seed/p1/100/100' },
    { rank: 2, name: 'TonMinerPRO', earned: '985,000', growth: '+180%', positive: true, avatar: 'https://picsum.photos/seed/p2/100/100' },
    { rank: 3, name: 'Satoshi_N', earned: '842,000', growth: '+150%', positive: true, avatar: 'https://picsum.photos/seed/p3/100/100' },
    { rank: 4, name: 'CryptoHunter', earned: '710,100', growth: '+110%', positive: true, avatar: 'https://picsum.photos/seed/p4/100/100' },
    { rank: 5, name: 'GeminiX', earned: '650,500', growth: '+95%', positive: true, avatar: 'https://picsum.photos/seed/p5/100/100' },
  ]
};

export default function RankPage() {
  const [timeframe, setTimeframe] = useState("alltime");
  const leaders = LEADERBOARD_DATA[timeframe];

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto min-h-screen pb-24">
      <header className="space-y-1">
        <h1 className="text-3xl font-headline font-bold text-primary uppercase tracking-tighter">Leaderboard</h1>
        <p className="text-sm text-muted-foreground">Top miners ranked by total FGC earned.</p>
      </header>

      <Tabs defaultValue="alltime" onValueChange={setTimeframe} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-secondary/30 border border-primary/10">
          <TabsTrigger value="daily" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold uppercase text-[10px]">Today</TabsTrigger>
          <TabsTrigger value="weekly" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold uppercase text-[10px]">This Week</TabsTrigger>
          <TabsTrigger value="alltime" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold uppercase text-[10px]">All Time</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Podium Visual */}
      <div className="flex items-end justify-center gap-1 py-8 relative">
        {/* Second Place */}
        <div className="flex flex-col items-center gap-2 group">
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-2 border-slate-400 overflow-hidden bg-secondary/50">
              <img src={leaders[1].avatar} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-slate-400 text-slate-900 w-6 h-6 rounded-full flex items-center justify-center border-2 border-background">
              <Medal size={14} />
            </div>
          </div>
          <div className="h-24 w-24 bg-slate-400/10 rounded-t-2xl flex flex-col items-center justify-center border-x border-t border-slate-400/20 shadow-[0_-5px_15px_rgba(148,163,184,0.1)]">
            <span className="text-xs font-headline font-bold text-slate-400">#2</span>
            <span className="text-[10px] font-black uppercase text-slate-400 truncate w-20 text-center">{leaders[1].name.split('_')[0]}</span>
            <span className="text-[9px] font-bold text-foreground/80 mt-1">{leaders[1].earned}</span>
          </div>
        </div>
        
        {/* First Place */}
        <div className="flex flex-col items-center gap-2 -mt-10 z-10">
          <div className="relative">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2">
               <Trophy size={40} className="text-primary pulsating-gold" />
            </div>
            <div className="w-24 h-24 rounded-full border-4 border-primary overflow-hidden shadow-[0_0_30px_rgba(255,215,0,0.4)]">
              <img src={leaders[0].avatar} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-0.5 rounded-full text-[10px] font-black uppercase shadow-lg border-2 border-background">
              WINNER
            </div>
          </div>
          <div className="h-32 w-28 bg-primary/10 rounded-t-2xl flex flex-col items-center justify-center border-x border-t border-primary/30 shadow-[0_-10px_20px_rgba(255,215,0,0.15)]">
            <span className="text-xl font-headline font-black text-primary">#1</span>
            <span className="text-[11px] font-black uppercase text-primary truncate w-24 text-center">{leaders[0].name}</span>
            <span className="text-xs font-bold text-foreground mt-1">{leaders[0].earned} FGC</span>
          </div>
        </div>
        
        {/* Third Place */}
        <div className="flex flex-col items-center gap-2">
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-2 border-amber-700 overflow-hidden bg-secondary/50">
              <img src={leaders[2].avatar} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-amber-700 text-white w-6 h-6 rounded-full flex items-center justify-center border-2 border-background">
              <Medal size={14} />
            </div>
          </div>
          <div className="h-20 w-24 bg-amber-900/10 rounded-t-2xl flex flex-col items-center justify-center border-x border-t border-amber-900/20 shadow-[0_-5px_15px_rgba(120,53,15,0.1)]">
            <span className="text-xs font-headline font-bold text-amber-700">#3</span>
            <span className="text-[10px] font-black uppercase text-amber-700 truncate w-20 text-center">{leaders[2].name.split('_')[0]}</span>
            <span className="text-[9px] font-bold text-foreground/80 mt-1">{leaders[2].earned}</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center px-4 py-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
          <span>Rank & Miner</span>
          <span>FGC Earned</span>
        </div>
        
        {leaders.slice(3).map((leader) => (
          <div key={leader.rank} className="flex items-center justify-between p-4 rounded-xl border bg-secondary/20 border-primary/5 hover:border-primary/20 transition-all group">
            <div className="flex items-center gap-4">
              <span className="text-lg font-headline font-black w-6 text-muted-foreground/50">{leader.rank}</span>
              <img src={leader.avatar} className="w-10 h-10 rounded-full border border-primary/10 grayscale group-hover:grayscale-0 transition-all" alt="" />
              <div>
                <div className="font-headline font-bold text-sm tracking-tight">{leader.name}</div>
                <div className="text-[9px] text-muted-foreground flex items-center gap-1 uppercase font-bold tracking-wider">
                  <Star size={10} className="text-primary" />
                  Elite Forge Miner
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-headline font-black text-primary">{leader.earned} <span className="text-[9px] opacity-60">FGC</span></div>
              <div className={cn(
                "text-[10px] flex items-center justify-end gap-1 font-bold",
                leader.positive ? "text-emerald-500" : "text-destructive"
              )}>
                {leader.positive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                {leader.growth}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* User's Own Rank (Fixed at bottom or separate) */}
      <Card className="mt-8 bg-primary/5 border-primary/30 border-2">
        <CardContent className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-black">
              ME
            </div>
            <div>
              <div className="font-headline font-bold text-sm">Your Current Rank</div>
              <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Global Ranking</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xl font-headline font-black text-primary">#1,422</div>
            <div className="text-[9px] text-muted-foreground font-bold">Top 15%</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
