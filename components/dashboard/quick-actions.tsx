'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Columns3, Shield, TrendingUp, Target, Zap } from 'lucide-react';

export default function QuickActions() {
  const actions = [
    {
      title: 'Ver Kanban',
      description: '10 colunas de workflow',
      href: '/dashboard/kanban',
      icon: Columns3,
      color: 'text-blue-400',
    },
    {
      title: 'Deployment Readiness',
      description: 'Checklists detalhadas',
      href: '/dashboard/deployment',
      icon: Shield,
      color: 'text-green-400',
    },
    {
      title: 'ROI Matrix',
      description: 'Esforço vs Lucro',
      href: '/dashboard/roi-matrix',
      icon: TrendingUp,
      color: 'text-purple-400',
    },
    {
      title: 'Maturidade',
      description: 'Scores 2026',
      href: '/dashboard/maturity',
      icon: Target,
      color: 'text-yellow-400',
    },
  ];

  return (
    <Card className="bg-slate-900/50 border-slate-800 shadow-lg">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Zap className="h-5 w-5 text-yellow-400" />
          Ações Rápidas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {actions.map((action) => (
            <Link key={action?.title} href={action?.href ?? '#'}>
              <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-blue-500/50 hover:bg-slate-800 transition-all cursor-pointer group">
                <action.icon className={`h-6 w-6 ${action?.color} mb-2 group-hover:scale-110 transition-transform`} />
                <h4 className="font-medium text-white text-sm mb-1">{action?.title}</h4>
                <p className="text-xs text-slate-400">{action?.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
