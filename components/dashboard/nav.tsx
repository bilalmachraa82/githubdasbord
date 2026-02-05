'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Columns3,
  Shield,
  TrendingUp,
  Target,
  ShoppingBag,
  LogOut,
  Github,
} from 'lucide-react';

const navigation = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Kanban Portfolio', href: '/dashboard/kanban', icon: Columns3 },
  { name: 'Deployment Readiness', href: '/dashboard/deployment', icon: Shield },
  { name: 'ROI Matrix', href: '/dashboard/roi-matrix', icon: TrendingUp },
  { name: 'Maturidade 2026', href: '/dashboard/maturity', icon: Target },
  { name: 'Mercado PME PT', href: '/dashboard/market', icon: ShoppingBag },
];

export default function DashboardNav() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Github className="h-8 w-8 text-blue-400" />
          <div>
            <h2 className="text-white font-bold text-lg">Portfolio</h2>
            <p className="text-slate-400 text-xs">Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all',
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-800">
        <Button
          onClick={() => signOut({ callbackUrl: '/' })}
          variant="ghost"
          className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-800"
        >
          <LogOut className="h-5 w-5 mr-3" />
          Logout
        </Button>
      </div>
    </aside>
  );
}
