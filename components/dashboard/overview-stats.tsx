'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Folder, Archive, Shield, Target } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  totalRepos: number;
  archivedCount: number;
  avgDeployment: number;
  avgMaturity: number;
}

export default function OverviewStats({
  totalRepos,
  archivedCount,
  avgDeployment,
  avgMaturity,
}: Props) {
  const stats = [
    {
      title: 'Total Repositórios',
      value: totalRepos,
      icon: Folder,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Arquivados',
      value: archivedCount,
      icon: Archive,
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/10',
    },
    {
      title: 'Média Deployment',
      value: `${avgDeployment?.toFixed?.(1) ?? 0}%`,
      icon: Shield,
      color: 'text-green-400',
      bgColor: 'bg-green-500/10',
    },
    {
      title: 'Média Maturidade',
      value: avgMaturity?.toFixed?.(0) ?? 0,
      icon: Target,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
    },
  ];

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat?.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="bg-slate-900/50 border-slate-800 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-300">
                {stat?.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat?.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat?.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stat?.value}</div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
