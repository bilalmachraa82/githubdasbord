'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Repository } from '@/lib/types';
import { Search, Target } from 'lucide-react';
import RepoDetailModal from '@/components/repo-detail-modal';
import { Progress } from '@/components/ui/progress';
import { ExportButtons } from '@/components/ui/export-buttons';

interface Props {
  repos: Repository[];
}

export default function MaturityTable({ repos }: Props) {
  const [search, setSearch] = useState('');
  const [selectedRepo, setSelectedRepo] = useState<Repository | null>(null);

  const filteredRepos = repos?.filter?.((r) =>
    r?.name?.toLowerCase?.()?.includes?.(search?.toLowerCase?.())
  ) ?? [];

  const getMaturityColor = (score: number) => {
    if (score >= 70) return 'text-green-400';
    if (score >= 40) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getProgressColor = (score: number) => {
    if (score >= 70) return 'bg-green-500';
    if (score >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <>
      <Card className="bg-slate-900/50 border-slate-800 shadow-lg">
        <CardHeader>
          <CardTitle className="text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-purple-400" />
              Repositórios ({filteredRepos?.length ?? 0})
            </div>
            <div className="flex items-center gap-4">
              <ExportButtons 
                data={filteredRepos.map(r => ({
                  nome: r.name,
                  maturity_score: r.maturityScore,
                  deployment_readiness: r.deploymentReadiness,
                  profit_potential: r.profitPotentialScore,
                  effort_weeks: r.effortWeeks,
                  risk_level: r.riskLevel,
                }))}
                filename="maturity-2026"
                columns={[
                  { key: 'nome', label: 'Nome' },
                  { key: 'maturity_score', label: 'Maturidade' },
                  { key: 'deployment_readiness', label: 'DR%' },
                  { key: 'profit_potential', label: 'Profit Potential' },
                  { key: 'effort_weeks', label: 'Esforço (semanas)' },
                  { key: 'risk_level', label: 'Risco' },
                ]}
              />
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Pesquisar..."
                  value={search}
                  onChange={(e) => setSearch(e?.target?.value ?? '')}
                  className="pl-10 bg-slate-800 border-slate-700 text-white"
                />
              </div>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredRepos?.map?.((repo) => {
              const breakdown = repo?.maturityBreakdown ?? {};
              const topCategories = Object.entries(breakdown)
                ?.sort?.((a, b) => (Number(b[1]) ?? 0) - (Number(a[1]) ?? 0))
                ?.slice?.(0, 3) ?? [];

              return (
                <div
                  key={repo?.id}
                  onClick={() => setSelectedRepo(repo)}
                  className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-purple-500/50 transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="text-white font-medium mb-1">{repo?.name}</h4>
                      <p className="text-sm text-slate-400 line-clamp-1">
                        {repo?.description}
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <div className={`text-2xl font-bold ${getMaturityColor(repo?.maturityScore ?? 0)}`}>
                        {repo?.maturityScore ?? 0}
                      </div>
                      <div className="text-xs text-slate-500">/ 100</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Progress 
                      value={repo?.maturityScore ?? 0} 
                      className="h-2"
                      indicatorClassName={getProgressColor(repo?.maturityScore ?? 0)}
                    />
                    
                    <div className="grid grid-cols-3 gap-3 text-xs">
                      {topCategories?.map?.(([category, score]) => (
                        <div key={category} className="flex items-center justify-between">
                          <span className="text-slate-400 truncate">{category}</span>
                          <span className="text-slate-300 font-medium ml-1">{String(score ?? '')}</span>
                        </div>
                      )) ?? []}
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
