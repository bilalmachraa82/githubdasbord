'use client';

import { Card } from '@/components/ui/card';
import { Repository } from '@/lib/types';
import { Shield, TrendingUp, Clock, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import RepoDetailModal from '@/components/repo-detail-modal';

interface Props {
  repo: Repository;
}

export default function KanbanCard({ repo }: Props) {
  const [showDetail, setShowDetail] = useState(false);

  const getRiskColor = (risk: string) => {
    const riskLower = risk?.toLowerCase?.() ?? '';
    if (riskLower === 'baixo' || riskLower === 'low') return 'text-green-400';
    if (riskLower === 'médio' || riskLower === 'medium') return 'text-yellow-400';
    return 'text-red-400';
  };

  const recommendations = repo?.recommendations?.top_3_actions ?? [];

  return (
    <>
      <Card
        className="bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all cursor-pointer p-4"
        onClick={() => setShowDetail(true)}
      >
        <h4 className="font-medium text-white text-sm mb-3 line-clamp-1">
          {repo?.name}
        </h4>

        <div className="space-y-2 mb-3">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1 text-slate-400">
              <Shield className="h-3 w-3" />
              <span>DR</span>
            </div>
            <span className="text-white font-medium">{repo?.deploymentReadiness ?? 0}%</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1 text-slate-400">
              <TrendingUp className="h-3 w-3" />
              <span>Profit</span>
            </div>
            <span className="text-white font-medium">{repo?.profitPotentialScore ?? 0}/100</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1 text-slate-400">
              <Clock className="h-3 w-3" />
              <span>Esforço</span>
            </div>
            <span className="text-white font-medium">{repo?.effortWeeks ?? 0}w</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1 text-slate-400">
              <AlertTriangle className="h-3 w-3" />
              <span>Risco</span>
            </div>
            <span className={`font-medium ${getRiskColor(repo?.riskLevel ?? '')}`}>
              {repo?.riskLevel ?? 'N/A'}
            </span>
          </div>
        </div>

        {recommendations?.length > 0 && (
          <div className="pt-3 border-t border-slate-700">
            <p className="text-xs text-slate-500 mb-1">Top 3 Ações:</p>
            <ul className="space-y-1">
              {recommendations?.slice?.(0, 3)?.map?.((action: string, idx: number) => (
                <li key={idx} className="text-xs text-slate-300 line-clamp-1">
                  • {action}
                </li>
              )) ?? []}
            </ul>
          </div>
        )}
      </Card>

      {showDetail && (
        <RepoDetailModal
          repo={repo}
          isOpen={showDetail}
          onClose={() => setShowDetail(false)}
        />
      )}
    </>
  );
}
