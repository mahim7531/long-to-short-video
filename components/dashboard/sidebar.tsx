"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import { 
  Home, 
  Video, 
  Calendar, 
  Settings, 
  Zap,
  LayoutDashboard,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { label: "Home", href: "/dashboard", icon: Home },
  { label: "My Videos", href: "/dashboard/videos", icon: Video },
  { label: "Schedule Post", href: "/dashboard/schedule", icon: Calendar },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen border-r border-white/10 bg-[#0a0a0f] flex flex-col fixed left-0 top-0 z-50">
      {/* Header */}
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center glow-violet-sm transition-all duration-300 group-hover:scale-110">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold gradient-text">ClipAI</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-violet-500/10 text-violet-400" 
                  : "text-muted-foreground hover:text-white hover:bg-white/5"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className={cn("w-5 h-5", isActive ? "text-violet-400" : "text-muted-foreground group-hover:text-white")} />
                <span className="font-medium">{item.label}</span>
              </div>
              {isActive && <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer / User Profile */}
      <div className="p-4 border-t border-white/10 bg-white/[0.02]">
        <div className="flex items-center justify-between px-2 py-2">
          <div className="flex items-center gap-3">
            <UserButton 
              appearance={{
                elements: {
                  avatarBox: "w-9 h-9 rounded-xl border border-white/10"
                }
              }}
            />

            <div className="flex flex-col">
              <span className="text-sm font-medium text-white truncate max-w-[100px]">User Account</span>
              <span className="text-[10px] text-muted-foreground">Pro Plan</span>
            </div>
          </div>
          <Link href="/dashboard/settings">
            <div className="p-2 rounded-lg hover:bg-white/5 transition-colors text-muted-foreground hover:text-white">
              <Settings className="w-4 h-4" />
            </div>
          </Link>
        </div>
      </div>
    </aside>
  );
}
