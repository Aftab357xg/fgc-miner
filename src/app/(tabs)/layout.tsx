import { BottomNav } from "@/components/layout/BottomNav";

export default function TabsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen pb-20">
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {children}
      </div>
      <BottomNav />
    </div>
  );
}
