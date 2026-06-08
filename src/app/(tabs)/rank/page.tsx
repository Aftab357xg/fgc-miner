
"use client"

import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Medal, Star, TrendingUp, Loader2 } from "lucide-react";
import { useFirestore, useCollection, useUser } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { cn } from "@/lib/utils";

type LeaderStats = {
  id: string;
  displayName?: string;
  totalMined: number;
  lastUpdateAt: number;
};

export default function RankPage() {
  const [timeframe, setTimeframe] = useState("alltime");
  const { user } = useUser();
  const firestore = useFirestore();

  // Query Top 50 users based on total mined (FGC Earned)
  const leaderboardQuery = useMemo(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, "mining_stats"),
      orderBy("totalMined", "desc"),
      limit(50)
    );
  }, [firestore]);

  const { data: leaders, loading } = useCollection<LeaderStats>(leaderboardQuery);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <Loader2 className="animate-spin text-primary" size={48} />
        <p className="text-muted-foreground font-headline uppercase tracking-widest text-xs">Loading Leaderboard...</p>
      </div>
    );
  }

  // Handle empty state
  if (!leaders || leaders.length === 0) {
    return (
      <div className="p-4 text-center mt-20 space-y-4">
        <Trophy size={48} className="mx-auto text-muted-foreground/20" />
        <h2 className="font-headline font-bold text-xl uppercase">No Rankings Yet</h2>
        <p className="text-sm text-muted-foreground">Start mining to be the first on the board!</p>
      </div>
    );
  }

  const podium = leaders.slice(0, 3);
  const listItems = leaders.slice(3);

  // Sorting for podium visual (2nd, 1st, 3rd)
  const sortedPodium = [
    podium[1] || null, // 2nd
    podium[0] || null, // 1st
    podium[2] || null, // 3rd
  ].filter(p => p !== null);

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
        {podium[1] && (
          <div className="flex flex-col items-center gap-2 group">
            <div className="relative">
              <div className="w-16 h-16 rounded-full border-2 border-slate-400 overflow-hidden bg-secondary/50">
                <img src={`https://picsum.photos/seed/${podium[1].id}/100/100`} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-slate-400 text-slate-900 w-6 h-6 rounded-full flex items-center justify-center border-2 border-background">
                <Medal size={14} />
              </div>
            </div>
            <div className="h-24 w-24 bg-slate-400/10 rounded-t-2xl flex flex-col items-center justify-center border-x border-t border-slate-400/20 shadow-[0_-5px_15px_rgba(148,163,184,0.1)]">
              <span className="text-xs font-headline font-bold text-slate-400">#2</span>
              <span className="text-[10px] font-black uppercase text-slate-400 truncate w-20 text-center">{podium[1].displayName || 'Miner'}</span>
              <span className="text-[9px] font-bold text-foreground/80 mt-1">{Math.floor(podium[1].totalMined).toLocaleString()}</span>
            </div>
          </div>
        )}
        
        {podium[0] && (
          <div className="flex flex-col items-center gap-2 -mt-10 z-10">
            <div className="relative">
              <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                 <Trophy size={40} className="text-primary pulsating-gold" />
              </div>
              <div className="w-24 h-24 rounded-full border-4 border-primary overflow-hidden shadow-[0_0_30px_rgba(255,215,0,0.4)]">
                <img src={`https://picsum.photos/seed/${podium[0].id}/100/100`} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-0.5 rounded-full text-[10px] font-black uppercase shadow-lg border-2 border-background">
                WINNER
              </div>
            </div>
            <div className="h-32 w-28 bg-primary/10 rounded-t-2xl flex flex-col items-center justify-center border-x border-t border-primary/30 shadow-[0_-10px_20px_rgba(255,215,0,0.15)]">
              <span className="text-xl font-headline font-black text-primary">#1</span>
              <span className="text-[11px] font-black uppercase text-primary truncate w-24 text-center">{podium[0].displayName || 'ForgeKing'}</span>
              <span className="text-xs font-bold text-foreground mt-1">{Math.floor(podium[0].totalMined).toLocaleString()} FGC</span>
            </div>
          </div>
        )}
        
        {podium[2] && (
          <div className="flex flex-col items-center gap-2">
            <div className="relative">
              <div className="w-16 h-16 rounded-full border-2 border-amber-700 overflow-hidden bg-secondary/50">
                <img src={`https://picsum.photos/seed/${podium[2].id}/100/100`} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-amber-700 text-white w-6 h-6 rounded-full flex items-center justify-center border-2 border-background">
                <Medal size={14} />
              </div>
            </div>
            <div className="h-20 w-24 bg-amber-900/10 rounded-t-2xl flex flex-col items-center justify-center border-x border-t border-amber-900/20 shadow-[0_-5px_15px_rgba(120,53,15,0.1)]">
              <span className="text-xs font-headline font-bold text-amber-700">#3</span>
              <span className="text-[10px] font-black uppercase text-amber-700 truncate w-20 text-center">{podium[2].displayName || 'Miner'}</span>
              <span className="text-[9px] font-bold text-foreground/80 mt-1">{Math.floor(podium[2].totalMined).toLocaleString()}</span>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center px-4 py-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
          <span>Rank & Miner</span>
          <span>FGC Earned</span>
        </div>
        
        <div className="space-y-2">
          {listItems.map((leader, index) => (
            <div key={leader.id} className="flex items-center justify-between p-4 rounded-xl border bg-secondary/20 border-primary/5 hover:border-primary/20 transition-all group">
              <div className="flex items-center gap-4">
                <span className="text-lg font-headline font-black w-6 text-muted-foreground/50">{index + 4}</span>
                <img src={`https://picsum.photos/seed/${leader.id}/100/100`} className="w-10 h-10 rounded-full border border-primary/10 grayscale group-hover:grayscale-0 transition-all" alt="" />
                <div>
                  <div className="font-headline font-bold text-sm tracking-tight">{leader.displayName || `Miner_${leader.id.slice(0, 4)}`}</div>
                  <div className="text-[9px] text-muted-foreground flex items-center gap-1 uppercase font-bold tracking-wider">
                    <Star size={10} className="text-primary" />
                    Forge Miner
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-headline font-black text-primary">{Math.floor(leader.totalMined).toLocaleString()} <span className="text-[9px] opacity-60">FGC</span></div>
                <div className="text-[10px] flex items-center justify-end gap-1 font-bold text-emerald-500">
                  <TrendingUp size={10} />
                  Stable
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* User's Own Rank Placeholder - Derived from query context */}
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
            <div className="text-xl font-headline font-black text-primary">#{(leaders.findIndex(l => l.id === user?.uid) + 1) || 'N/A'}</div>
            <div className="text-[9px] text-muted-foreground font-bold">In-Game Score</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
