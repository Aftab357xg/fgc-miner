
"use client"

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight, Twitter, Send, Youtube, Calendar, Loader2 } from "lucide-react";
import { useUser, useFirestore, useDoc } from "@/firebase";
import { doc, setDoc, updateDoc, increment, serverTimestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

type RewardData = {
  lastDailyAt: any;
  streak: number;
};

const TASKS = [
  { id: 'daily', type: 'daily', title: 'Daily Check-in', reward: 0.05, icon: Calendar },
  { id: 'twitter', type: 'social', title: 'Follow on X', reward: 0.10, icon: Twitter },
  { id: 'telegram', type: 'social', title: 'Join Telegram', reward: 0.10, icon: Send },
  { id: 'youtube', type: 'social', title: 'Subscribe YouTube', reward: 0.15, icon: Youtube },
];

export default function TasksPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [claiming, setClaiming] = useState<string | null>(null);

  const rewardRef = user?.uid ? doc(firestore!, 'daily_rewards', user.uid) : null;
  const { data: rewardData } = useDoc<RewardData>(rewardRef);

  const statsRef = user?.uid ? doc(firestore!, 'mining_stats', user.uid) : null;

  const handleDailyClaim = async () => {
    if (!rewardRef || !statsRef) return;
    setClaiming('daily');
    
    const now = new Date();
    const lastClaim = rewardData?.lastDailyAt?.toDate();
    const isReady = !lastClaim || (now.getTime() - lastClaim.getTime() > 24 * 60 * 60 * 1000);

    if (isReady) {
      await setDoc(rewardRef, {
        lastDailyAt: serverTimestamp(),
        streak: increment(1)
      }, { merge: true });
      
      await updateDoc(statsRef, {
        tonBalance: increment(0.05)
      });

      toast({
        title: "Claimed!",
        description: "0.05 TON added to your balance.",
      });
    } else {
      toast({
        title: "Not Ready",
        description: "Come back tomorrow for your next reward.",
        variant: "destructive"
      });
    }
    setClaiming(null);
  };

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      <header className="space-y-1">
        <h1 className="text-3xl font-headline font-bold text-primary uppercase tracking-tighter">Forge Tasks</h1>
        <p className="text-sm text-muted-foreground">Complete tasks to increase your balance.</p>
      </header>

      <div className="space-y-4">
        <h2 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Earning Opportunities</h2>
        
        {TASKS.map((task) => {
          const Icon = task.icon;
          const isDaily = task.id === 'daily';
          const isClaiming = claiming === task.id;

          return (
            <Card key={task.id} className="bg-secondary/30 border-primary/10 overflow-hidden hover:border-primary/30 transition-all">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Icon size={24} />
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="font-headline font-bold text-sm">{task.title}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-primary font-bold">{task.reward} TON</span>
                    </div>
                  </div>
                </div>
                
                {isDaily ? (
                  <Button 
                    size="sm" 
                    onClick={handleDailyClaim}
                    disabled={isClaiming}
                    className="bg-primary text-primary-foreground font-bold h-8 px-4 rounded-lg"
                  >
                    {isClaiming ? <Loader2 className="animate-spin w-4 h-4" /> : "Claim"}
                  </Button>
                ) : (
                  <div className="text-muted-foreground">
                    <ChevronRight size={20} />
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="bg-accent/10 border-accent/20">
        <CardContent className="p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
            <CheckCircle2 size={24} />
          </div>
          <div className="flex-1">
            <h4 className="font-headline font-bold text-sm text-accent-foreground">Loyalty Bonus</h4>
            <p className="text-xs text-muted-foreground">Check in {rewardData?.streak || 0}/10 days for a massive boost.</p>
          </div>
          <Badge variant="outline" className="border-accent/40 text-accent-foreground">{rewardData?.streak || 0}/10</Badge>
        </CardContent>
      </Card>
    </div>
  );
}
