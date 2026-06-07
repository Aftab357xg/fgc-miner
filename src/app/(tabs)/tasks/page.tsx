"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight, Twitter, Send, Youtube, Calendar } from "lucide-react";

const tasks = [
  { id: 1, type: 'daily', title: 'Daily Check-in', reward: '0.05 TON', icon: Calendar, status: 'claimable' },
  { id: 2, type: 'social', title: 'Follow on X', reward: '0.10 TON', icon: Twitter, status: 'todo' },
  { id: 3, type: 'social', title: 'Join Telegram', reward: '0.10 TON', icon: Send, status: 'todo' },
  { id: 4, type: 'social', title: 'Subscribe YouTube', reward: '0.15 TON', icon: Youtube, status: 'todo' },
];

export default function TasksPage() {
  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      <header className="space-y-1">
        <h1 className="text-3xl font-headline font-bold text-primary uppercase tracking-tighter">Forge Tasks</h1>
        <p className="text-sm text-muted-foreground">Complete tasks to increase your balance.</p>
      </header>

      <div className="space-y-4">
        <h2 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Earning Opportunities</h2>
        
        {tasks.map((task) => {
          const Icon = task.icon;
          return (
            <Card key={task.id} className="bg-secondary/30 border-primary/10 overflow-hidden hover:border-primary/30 transition-all cursor-pointer">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Icon size={24} />
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="font-headline font-bold text-sm">{task.title}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-primary font-bold">{task.reward}</span>
                    </div>
                  </div>
                </div>
                
                {task.status === 'claimable' ? (
                  <Button size="sm" className="bg-primary text-primary-foreground font-bold h-8 px-4 rounded-lg">
                    Claim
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
            <h4 className="font-headline font-bold text-sm text-accent-foreground">Achievement Unlocked</h4>
            <p className="text-xs text-muted-foreground">Complete 10 tasks to earn a 5 H/s boost.</p>
          </div>
          <Badge variant="outline" className="border-accent/40 text-accent-foreground">2/10</Badge>
        </CardContent>
      </Card>
    </div>
  );
}
