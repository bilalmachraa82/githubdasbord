'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Repository } from '@/lib/types';
import { TrendingUp, Clock, AlertTriangle, Shield } from 'lucide-react';
import RepoDetailModal from '@/components/repo-detail-modal';
import { ExportButtons } from '@/components/ui/export-buttons';

interface Props {
  repos: Repository[];
}

export default function ROITable({ repos }: Props) {
  const [selectedRepo, setSelectedRepo] = useState<Repository | null>(null);

  const getRiskColor = (risk: string) => {
    const riskLower = risk?.toLowerCase?.() ?? '';
    if (riskLower === 'baixo' || riskLower === 'low') return 'text-green-400';
    if (riskLower === 'médio' || riskLower === 'medium') return 'text-yellow-400';
    return 'text-red-400';
  };

  const getROICategory = (effort: number, profit: number) => {
    if (effort < 4 && profit >= 70) return { label: 'Quick Win', color: 'bg-green-500/20 text-green-300' };
    if (profit >= 70) return { label: 'High Value', color: 'bg-purple-500/20 text-purple-300' };
    if (effort >= 8) return { label: 'Long Term', color: 'bg-blue-500/20 text-blue-300' };
    return { label: 'Standard', color: 'bg-slate-500/20 text-slate-300' };
  };

  return (
    <>
      <Card className="bg-slate-900/50 border-slate-800 shadow-lg">
        <CardHeader>
          <CardTitle className="text-white flex items-center justify-between">
            <span>Top Repositórios por ROI Score</span>
            <ExportButtons 
              data={repos.slice(0, 20).map(r => ({
                nome: r.name,
                roi_score: r.roiScore,
                profit_potential: r.profitPotentialScore,
                effort_weeks: r.effortWeeks,
                risk_level: r.riskLevel,
                deployment_readiness: r.deploymentReadiness,
              }))}
              filename="roi-matrix"
              columns={[
                { key: 'nome', label: 'Nome' },
                { key: 'roi_score', label: 'ROI Score' },
                { key: 'profit_potential', label: 'Profit Potential' },
                { key: 'effort_weeks', label: 'Esforço (semanas)' },
                { key: 'risk_level', label: 'Risco' },
                { key: 'deployment_readiness', label: 'DR%' },
              ]}
            />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {repos?.slice?.(0, 20)?.map?.((repo) => {
              const category = getROICategory(repo?.effortWeeks ?? 0, repo?.profitPotentialScore ?? 0);
              return (
                <div
                  key={repo?.id}
                  onClick={() => setSelectedRepo(repo)}
                  className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-purple-500/50 transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-white font-medium">{repo?.name}</h4>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${category?.color}`}>
                          {category?.label}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 line-clamp-1">{repo?.description}</p>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-2xl font-bold text-purple-400">
                        {repo?.roiScore?.toFixed?.(1) ?? 0}
                      </div>
                      <div className="text-xs text-slate-500">ROI Score</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-purple-400" />
                      <div>
                        <div className="text-xs text-slate-400">Profit</div>
                        <div className="text-sm font-medium text-white">{repo?.profitPotentialScore ?? 0}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-400" />
                      <div>
                        <div className="text-xs text-slate-400">Esforço</div>
                        <div className="text-sm font-medium text-white">{repo?.effortWeeks ?? 0}w</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-green-400" />
                      <div>
                        <div className="text-xs text-slate-400">Deploy</div>
                        <div className="text-sm font-medium text-white">{repo?.deploymentReadiness ?? 0}%</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-400" />
                      <div>
                        <div className="text-xs text-slate-400">Risco</div>
                        <div className={`text-sm font-medium ${getRiskColor(repo?.riskLevel ?? '')}`}>
                          {repo?.riskLevel ?? 'N/A'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }) ?? []}
          </div>
        </CardContent>
      </Card>

      {selectedRepo && (
        <RepoDetailModal
          repo={selectedRepo}
          isOpen={!!selectedRepo}
          onClose={() => setSelectedRepo(null)}
        />
      )}
    </>
  );
}
