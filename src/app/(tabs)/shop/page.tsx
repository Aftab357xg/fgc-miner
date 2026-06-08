
"use client"

import { useMining } from "@/hooks/use-mining";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Server, Cpu, Wind, Coins, Loader2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const SHOP_ITEMS = [
  { 
    id: 'cool_v1', 
    name: 'Cooling Unit V1', 
    description: 'Stabilize your hardware to prevent thermal throttling.', 
    cost: 0.1, 
    boost: 25, 
    icon: Wind, 
    image: 'https://picsum.photos/seed/shop1/400/300' 
  },
  { 
    id: 'engine_pro', 
    name: 'Hash Engine PRO', 
    description: 'A professional grade mining engine for high yield.', 
    cost: 0.5, 
    boost: 150, 
    icon: Cpu, 
    image: 'https://picsum.photos/seed/shop2/400/300' 
  },
  { 
    id: 'server_rack', 
    name: 'Forge Server Rack', 
    description: 'The ultimate mining hardware stack for the forge.', 
    cost: 2.5, 
    boost: 1000, 
    icon: Server, 
    image: 'https://picsum.photos/seed/shop3/400/300' 
  },
];

export default function ShopPage() {
  const { stats, upgradePower } = useMining();
  const { toast } = useToast();
  const [buyingId, setBuyingId] = useState<string | null>(null);

  const handlePurchase = async (id: string, cost: number, boost: number) => {
    setBuyingId(id);
    try {
      const success = await upgradePower(cost, boost);
      if (success) {
        toast({
          title: "Upgrade Successful!",
          description: `Power increased by ${boost} H/s.`,
        });
      } else {
        toast({
          title: "Insufficient Balance",
          description: "You need more TON to purchase this upgrade.",
          variant: "destructive"
        });
      }
    } finally {
      setBuyingId(null);
    }
  };

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      <header className="flex justify-between items-start">
        <div className="space-y-1">
          <h1 className="text-3xl font-headline font-bold text-primary uppercase tracking-tighter">Marketplace</h1>
          <p className="text-sm text-muted-foreground">Premium upgrades for your mining forge.</p>
        </div>
        <div className="bg-primary/10 border border-primary/20 px-3 py-1 rounded-full flex items-center gap-2">
          <Coins size={14} className="text-primary" />
          <span className="font-headline font-bold text-sm">{stats.tonBalance.toFixed(4)}</span>
        </div>
      </header>

      <div className="space-y-6">
        {SHOP_ITEMS.map((item) => {
          const Icon = item.icon;
          const isBuying = buyingId === item.id;
          const canAfford = stats.tonBalance >= item.cost;
          
          return (
            <Card key={item.id} className="bg-secondary/30 border-primary/10 overflow-hidden flex flex-col group">
              <div className="relative h-40 overflow-hidden">
                <Image 
                  src={item.image} 
                  alt={item.name} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-500" 
                  data-ai-hint="mining server"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground font-black uppercase">
                  +{item.boost} H/s
                </Badge>
              </div>
              <CardContent className="p-4 space-y-2 flex-1">
                <div className="flex items-center gap-2 text-primary">
                  <Icon size={18} />
                  <h3 className="font-headline font-bold text-lg uppercase tracking-tight">{item.name}</h3>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button 
                  onClick={() => handlePurchase(item.id, item.cost, item.boost)}
                  disabled={isBuying || !canAfford}
                  className="w-full bg-primary text-primary-foreground font-black uppercase tracking-widest h-12 shadow-[0_4px_15px_rgba(255,215,0,0.2)]"
                >
                  {isBuying ? <Loader2 className="animate-spin" /> : `Upgrade for ${item.cost} TON`}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
