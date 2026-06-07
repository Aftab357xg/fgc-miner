"use client"

import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { suggestUpgrade, UpgradeAdvisorOutput } from '@/ai/flows/upgrade-advisor-ai';
import { useToast } from '@/hooks/use-toast';

export function AIAdvisor({ currentPower, balance }: { currentPower: number, balance: number }) {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<UpgradeAdvisorOutput | null>(null);
  const { toast } = useToast();

  const handleConsult = async () => {
    setLoading(true);
    try {
      const result = await suggestUpgrade({
        currentMiningOutput: currentPower,
        tonBalance: balance,
        availableUpgrades: [
          { id: '1', name: 'Cooling Unit', costTon: 2, miningPowerIncrease: 5, description: 'Increases hash efficiency by 5 H/s' },
          { id: '2', name: 'GPU Array V2', costTon: 5, miningPowerIncrease: 15, description: 'Massive jump in mining speed' },
          { id: '3', name: 'Server Rack', costTon: 15, miningPowerIncrease: 50, description: 'Elite tier hardware for serious miners' },
        ]
      });
      setSuggestion(result);
    } catch (error) {
      toast({
        title: "AI Strategist Error",
        description: "Failed to connect to the profit engine.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-card/50 border-primary/20 overflow-hidden relative group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Sparkles size={80} className="text-primary" />
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2 font-headline uppercase tracking-tight">
          <Sparkles className="text-primary" size={20} />
          AI Profit Strategist
        </CardTitle>
      </CardHeader>
      <CardContent>
        {suggestion ? (
          <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2">
            <p className="text-sm text-muted-foreground leading-relaxed italic">
              "{suggestion.reasoning}"
            </p>
            <Button 
              onClick={() => setSuggestion(null)} 
              variant="outline" 
              size="sm" 
              className="w-full border-primary/30 hover:bg-primary/10 text-primary"
            >
              Get Another Tip
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Let the Forge AI analyze your current stats and suggest the most efficient upgrade.
            </p>
            <Button 
              onClick={handleConsult} 
              disabled={loading}
              className="w-full bg-primary text-primary-foreground font-bold"
            >
              {loading ? <Loader2 className="animate-spin mr-2" size={16} /> : <Sparkles className="mr-2" size={16} />}
              {loading ? "Analyzing..." : "Analyze Profit Efficiency"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
