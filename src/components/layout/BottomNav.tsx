"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Pickaxe, ListTodo, Users, Trophy, ShoppingBag, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Home', path: '/home', icon: Pickaxe },
  { label: 'Tasks', path: '/tasks', icon: ListTodo },
  { label: 'Team', path: '/team', icon: Users },
  { label: 'Rank', path: '/rank', icon: Trophy },
  { label: 'Shop', path: '/shop', icon: ShoppingBag },
  { label: 'Wallet', path: '/wallet', icon: Wallet },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-background/80 backdrop-blur-xl border-t border-primary/10 flex items-center justify-around px-2 pb-2 z-50">
      {navItems.map((item) => {
        const isActive = pathname.startsWith(item.path);
        const Icon = item.icon;
        
        return (
          <Link 
            key={item.path} 
            href={item.path}
            className={cn(
              "flex flex-col items-center justify-center flex-1 gap-1 transition-all",
              isActive ? "text-primary" : "text-muted-foreground hover:text-primary/60"
            )}
          >
            <div className={cn(
              "p-2 rounded-xl transition-all",
              isActive && "bg-primary/10"
            )}>
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className="text-[10px] font-medium uppercase tracking-wider">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
