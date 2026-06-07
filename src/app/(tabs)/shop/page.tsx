"use client"

import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Server, Cpu, Wind, Coins } from "lucide-react";
import Image from "next/image";

const items = [
  { 
    id: 1, 
    name: 'Cooling Unit V1', 
    description: 'Stabilize your hardware to prevent thermal throttling.', 
    cost: 2, 
    boost: '+5 H/s', 
    icon: Wind, 
    image: 'https://picsum.photos/seed/shop1/400/300' 
  },
  { 
    id: 2, 
    name: 'Hash Engine PRO', 
    description: 'A professional grade mining engine for high yield.', 
    cost: 5, 
    boost: '+15 H/s', 
    icon: Cpu, 
    image: 'https://picsum.photos/seed/shop2/400/300' 
  },
  { 
    id: 3, 
    name: 'Forge Server Rack', 
    description: 'The ultimate mining hardware stack for the forge.', 
    cost: 15, 
    boost: '+50 H/s', 
    icon: Server, 
    image: 'https://picsum.photos/seed/shop3/400/300' 
  },
];

export default function ShopPage() {
  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      <header className="flex justify-between items-start">
        <div className="space-y-1">
          <h1 className="text-3xl font-headline font-bold text-primary uppercase tracking-tighter">Marketplace</h1>
          <p className="text-sm text-muted-foreground">Premium upgrades for your mining forge.</p>
        </div>
        <div className="bg-primary/10 border border-primary/20 px-3 py-1 rounded-full flex items-center gap-2">
          <Coins size={14} className="text-primary" />
          <span className="font-headline font-bold text-sm">5.25</span>
        </div>
      </header>

      <div className="space-y-6">
        {items.map((item) => {
          const Icon = item.icon;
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
                  {item.boost}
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
                <Button className="w-full bg-primary text-primary-foreground font-black uppercase tracking-widest h-12 shadow-[0_4px_15px_rgba(255,215,0,0.2)]">
                  Upgrade for {item.cost} TON
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
