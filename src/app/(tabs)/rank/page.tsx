"use client"

import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Medal, Star, TrendingUp } from "lucide-react";

const leaders = [
  { rank: 1, name: 'ForgeKing_77', power: '1,240.5', mined: '450.2', avatar: 'https://picsum.photos/seed/p1/50/50' },
  { rank: 2, name: 'TonMinerPRO', power: '985.2', mined: '320.1', avatar: 'https://picsum.photos/seed/p2/50/50' },
  { rank: 3, name: 'Satoshi_N', power: '842.0', mined: '280.5', avatar: 'https://picsum.photos/seed/p3/50/50' },
  { rank: 4, name: 'CryptoHunter', power: '710.1', mined: '195.4', avatar: 'https://picsum.photos/seed/p4/50/50' },
  { rank: 5, name: 'GeminiX', power: '650.5', mined: '150.2', avatar: 'https://picsum.photos/seed/p5/50/50' },
];

export default function RankPage() {
  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      <header className="space-y-1">
        <h1 className="text-3xl font-headline font-bold text-primary uppercase tracking-tighter">Hall of Fame</h1>
        <p className="text-sm text-muted-foreground">The elite miners of TONForge global network.</p>
      </header>

      {/* Top 3 Visual */}
      <div className="flex items-end justify-center gap-2 py-4">
        <div className="flex flex-col items-center gap-2">
          <div className="w-16 h-16 rounded-full border-2 border-secondary overflow-hidden bg-secondary/50">
            <img src={leaders[1].avatar} alt="" className="w-full h-full object-cover grayscale" />
          </div>
          <div className="h-16 w-20 bg-secondary/30 rounded-t-xl flex flex-col items-center justify-center border-x border-t border-primary/5">
            <Medal size={24} className="text-slate-400" />
            <span className="text-[10px] font-bold uppercase">#2</span>
          </div>
        </div>
        
        <div className="flex flex-col items-center gap-2 mb-4">
          <Trophy size={40} className="text-primary pulsating-gold mb-2" />
          <div className="w-20 h-20 rounded-full border-4 border-primary overflow-hidden shadow-[0_0_20px_rgba(255,215,0,0.3)]">
            <img src={leaders[0].avatar} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="h-24 w-24 bg-primary/10 rounded-t-xl flex flex-col items-center justify-center border-x border-t border-primary/20">
            <span className="text-xl font-black text-primary">#1</span>
            <span className="text-[8px] font-bold uppercase tracking-widest text-primary">Master Miner</span>
          </div>
        </div>
        
        <div className="flex flex-col items-center gap-2">
          <div className="w-16 h-16 rounded-full border-2 border-secondary overflow-hidden bg-secondary/50">
            <img src={leaders[2].avatar} alt="" className="w-full h-full object-cover grayscale" />
          </div>
          <div className="h-12 w-20 bg-secondary/30 rounded-t-xl flex flex-col items-center justify-center border-x border-t border-primary/5">
            <Medal size={20} className="text-amber-700" />
            <span className="text-[10px] font-bold uppercase">#3</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center px-4 py-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
          <span>Rank & Miner</span>
          <span>Mining Power</span>
        </div>
        
        {leaders.map((leader) => (
          <div key={leader.rank} className={`flex items-center justify-between p-4 rounded-xl border ${leader.rank === 1 ? 'bg-primary/5 border-primary/20' : 'bg-secondary/20 border-primary/5'}`}>
            <div className="flex items-center gap-4">
              <span className={`text-lg font-headline font-black w-6 ${leader.rank <= 3 ? 'text-primary' : 'text-muted-foreground'}`}>{leader.rank}</span>
              <img src={leader.avatar} className="w-10 h-10 rounded-full border border-primary/10" alt="" />
              <div>
                <div className="font-headline font-bold text-sm">{leader.name}</div>
                <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <Star size={10} className="text-primary" />
                  Elite Miner
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-headline font-black text-primary">{leader.power} <span className="text-[8px] opacity-60">H/s</span></div>
              <div className="text-[10px] text-muted-foreground flex items-center justify-end gap-1">
                <TrendingUp size={10} />
                +2.4%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
