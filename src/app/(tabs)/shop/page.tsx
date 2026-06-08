
"use client"

import { useMining } from "@/hooks/use-mining";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Coins, Loader2, Cpu, Thermometer, Zap, Diamond, Rocket, ShieldCheck, Brain } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { SHOP_ITEMS, FGC_TO_TON_RATE } from "@/lib/constants";
import placeholderData from '@/app/lib/placeholder-images.json';

export default function ShopPage() {
  const { stats, upgradePower } = useMining();
  const { toast } = useToast();
  const [buyingId, setBuyingId] = useState<string | null>(null);

  const handlePurchase = async (id: string, cost: number, dailyReward: number) => {
    setBuyingId(id);
    const hourlyBoost = dailyReward / 24;
    try {
      const success = await upgradePower(cost, hourlyBoost);
      if (success) {
        toast({
          title: "Upgrade Successful!",
          description: `Daily rewards increased by ${dailyReward.toLocaleString()} FGC.`,
        });
      } else {
        toast({
          title: "Insufficient Balance",
          description: "You need more FGC to purchase this upgrade.",
          variant: "destructive"
        });
      }
    } finally {
      setBuyingId(null);
    }
  };

  const getFeatureIcon = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('hash') || t.includes('rocket')) return <Rocket size={12} className="text-primary" />;
    if (t.includes('tech') || t.includes('chip')) return <Cpu size={12} className="text-primary" />;
    if (t.includes('stable') || t.includes('shield')) return <ShieldCheck size={12} className="text-primary" />;
    if (t.includes('ai') || t.includes('brain')) return <Brain size={12} className="text-primary" />;
    if (t.includes('heat') || t.includes('temp')) return <Thermometer size={12} className="text-primary" />;
    return <Zap size={12} className="text-primary" />;
  };

  // Find image from placeholder data or fallback to item.image
  const getImagePath = (id: string, fallback: string) => {
    const match = placeholderData.placeholderImages.find(p => p.id === id || p.id === id.replace('_', '-'));
    return match ? match.imageUrl : fallback;
  };

  const getImageHint = (id: string) => {
    const match = placeholderData.placeholderImages.find(p => p.id === id || p.id === id.replace('_', '-'));
    return match ? match.imageHint : "mining hardware";
  };

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto pb-24">
      <header className="flex justify-between items-center">
        <div className="space-y-0.5">
          <h1 className="text-2xl font-headline font-bold text-primary uppercase tracking-tighter">Marketplace</h1>
          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Premium Hardware</p>
        </div>
        <div className="bg-primary/10 border border-primary/20 px-3 py-1 rounded-full flex items-center gap-2">
          <Coins size={14} className="text-primary" />
          <span className="font-headline font-bold text-sm">{Math.floor(stats.tonBalance).toLocaleString()} FGC</span>
        </div>
      </header>

      <div className="space-y-6">
        {SHOP_ITEMS.map((item, index) => {
          const isBuying = buyingId === item.id;
          const canAfford = stats.tonBalance >= item.cost;
          const tonValue = item.cost * FGC_TO_TON_RATE;
          const imagePath = getImagePath(item.id, item.image);
          const imageHint = getImageHint(item.id);
          
          return (
            <Card key={item.id} className="bg-black border-primary/20 overflow-hidden flex flex-col group relative rounded-xl">
              {/* Image Section - Full Width */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-secondary/20">
                <Image 
                  src={imagePath} 
                  alt={item.name} 
                  fill 
                  priority={index === 0}
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  data-ai-hint={imageHint}
                />
                
                {/* Visual Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
                
                {/* Daily Reward Badge */}
                <div className="absolute top-4 right-4 bg-primary text-black font-black uppercase text-[9px] px-3 py-1 rounded-md shadow-[0_0_20px_rgba(255,215,0,0.5)] border border-primary/50 flex flex-col items-center z-20">
                  <span className="leading-none whitespace-nowrap">Daily Reward</span>
                  <span className="text-sm">+{item.dailyReward.toLocaleString()} FGC/day</span>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="bg-primary p-1.5 rounded-lg shadow-lg">
                        <Cpu size={16} className="text-black" />
                      </div>
                      <h3 className="font-headline font-black text-2xl text-primary uppercase tracking-tighter leading-none drop-shadow-lg">
                        {item.name}
                      </h3>
                    </div>
                    
                    <p className="text-sm text-foreground/90 font-medium leading-tight max-w-[85%] drop-shadow-md">
                      {item.description}
                    </p>

                    <div className="grid grid-cols-1 gap-2 pt-1">
                      {item.features?.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="p-1 rounded-full bg-primary/20 border border-primary/30 flex-shrink-0">
                            {getFeatureIcon(feature.title)}
                          </div>
                          <div className="text-[10px]">
                            <span className="font-bold text-white block uppercase leading-none">{feature.title}</span>
                            <span className="text-muted-foreground leading-none">{feature.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Purchase Button */}
              <CardContent className="p-0">
                <Button 
                  onClick={() => handlePurchase(item.id, item.cost, item.dailyReward)}
                  disabled={isBuying || !canAfford}
                  className="w-full bg-primary hover:bg-primary/90 text-black font-black uppercase tracking-widest h-14 rounded-none gap-3 shadow-[0_-10px_30px_rgba(255,215,0,0.2)] transition-all"
                >
                  {isBuying ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <>
                      <Diamond size={18} className="fill-black" />
                      UPGRADE FOR {tonValue.toLocaleString(undefined, { minimumFractionDigits: 1 })} TON
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
