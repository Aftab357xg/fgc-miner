"use client"

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, UserPlus, Copy, Share2, Percent } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function TeamPage() {
  const { toast } = useToast();
  
  const handleCopy = () => {
    navigator.clipboard.writeText("https://t.me/tonforge_bot?start=ref123");
    toast({
      title: "Link Copied",
      description: "Referral link copied to clipboard.",
    });
  };

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      <header className="space-y-1">
        <h1 className="text-3xl font-headline font-bold text-primary uppercase tracking-tighter">Forge Team</h1>
        <p className="text-sm text-muted-foreground">Invite friends and earn 10% commission on their mining output.</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-secondary/30 border-primary/10">
          <CardContent className="p-4 space-y-1">
            <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
              <Users size={12} className="text-primary" />
              Total Friends
            </div>
            <div className="text-2xl font-headline font-bold">12</div>
          </CardContent>
        </Card>
        <Card className="bg-secondary/30 border-primary/10">
          <CardContent className="p-4 space-y-1">
            <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
              <Percent size={12} className="text-accent" />
              Bonus Power
            </div>
            <div className="text-2xl font-headline font-bold">+2.4 <span className="text-xs text-primary">H/s</span></div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-primary/5 border-primary/20 relative overflow-hidden">
        <CardContent className="p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-headline font-bold text-lg text-primary uppercase">Your Referral Link</h2>
            <p className="text-xs text-muted-foreground">Earn rewards for every friend who joins the forge.</p>
          </div>
          
          <div className="flex gap-2">
            <div className="flex-1 bg-background/50 border border-primary/20 rounded-lg px-3 py-2 text-sm text-muted-foreground truncate flex items-center">
              t.me/tonforge_bot?start=ref123
            </div>
            <Button size="icon" variant="outline" onClick={handleCopy} className="border-primary/20">
              <Copy size={18} className="text-primary" />
            </Button>
          </div>
          
          <Button className="w-full bg-primary text-primary-foreground font-bold h-12 gap-2 uppercase tracking-widest">
            <Share2 size={18} />
            Share With Friends
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Recent Referrals</h2>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-secondary/20 rounded-xl border border-primary/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
                  U{i}
                </div>
                <div>
                  <div className="text-sm font-medium">User_{4213 + i}</div>
                  <div className="text-[10px] text-muted-foreground">Joined 2h ago</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-primary">+0.05 TON</div>
                <div className="text-[10px] text-muted-foreground">Commission</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
