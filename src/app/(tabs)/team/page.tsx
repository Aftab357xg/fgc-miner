
"use client"

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, UserPlus, Copy, Share2, Percent, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUser, useFirestore, useCollection } from "@/firebase";
import { collection, query, where, orderBy } from "firebase/firestore";
import { useMemo } from "react";
import { useMining } from "@/hooks/use-mining";

type ReferralRecord = {
  id: string;
  referredId: string;
  referredName: string;
  timestamp: any;
};

export default function TeamPage() {
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();
  const { stats } = useMining();

  const referralQuery = useMemo(() => {
    if (!firestore || !user?.uid) return null;
    return query(
      collection(firestore, "referrals"),
      where("referrerId", "==", user.uid),
      orderBy("timestamp", "desc")
    );
  }, [firestore, user?.uid]);

  const { data: referrals, loading: loadingReferrals } = useCollection<ReferralRecord>(referralQuery);
  
  const handleCopy = () => {
    const refLink = `https://t.me/tonforge_bot?start=ref${user?.uid}`;
    navigator.clipboard.writeText(refLink);
    toast({
      title: "Link Copied",
      description: "Your unique referral link is ready to share.",
    });
  };

  const referralLink = user?.uid ? `t.me/tonforge_bot?start=ref${user.uid.slice(0, 8)}` : "Loading...";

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
            <div className="text-2xl font-headline font-bold">
              {stats.referralCount || 0}
            </div>
          </CardContent>
        </Card>
        <Card className="bg-secondary/30 border-primary/10">
          <CardContent className="p-4 space-y-1">
            <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
              <Percent size={12} className="text-accent" />
              Commission
            </div>
            <div className="text-2xl font-headline font-bold">
              {Math.floor(stats.referralCommission || 0).toLocaleString()} <span className="text-xs text-primary">FGC</span>
            </div>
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
              {referralLink}
            </div>
            <Button size="icon" variant="outline" onClick={handleCopy} className="border-primary/20">
              <Copy size={18} className="text-primary" />
            </Button>
          </div>
          
          <Button onClick={handleCopy} className="w-full bg-primary text-primary-foreground font-bold h-12 gap-2 uppercase tracking-widest">
            <Share2 size={18} />
            Share With Friends
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Recent Referrals</h2>
        <div className="space-y-2">
          {loadingReferrals ? (
            <div className="flex justify-center py-8">
              <Loader2 className="animate-spin text-primary/40" />
            </div>
          ) : referrals.length > 0 ? (
            referrals.map((ref) => (
              <div key={ref.id} className="flex items-center justify-between p-3 bg-secondary/20 rounded-xl border border-primary/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold uppercase">
                    {ref.referredName?.slice(0, 2) || "U"}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{ref.referredName || `Miner_${ref.referredId.slice(0, 4)}`}</div>
                    <div className="text-[10px] text-muted-foreground">
                      {ref.timestamp?.toDate ? ref.timestamp.toDate().toLocaleDateString() : "Just joined"}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-primary">Active</div>
                  <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Mining Commission</div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-secondary/10 rounded-2xl border border-dashed border-primary/5">
              <Users className="mx-auto text-muted-foreground/20 mb-3" size={32} />
              <p className="text-sm text-muted-foreground font-medium italic">No referrals yet</p>
              <p className="text-[10px] text-muted-foreground/60 uppercase tracking-widest mt-1">Invite friends to start earning</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
