'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Repository } from '@/lib/types';
import { Search, Shield, AlertCircle } from 'lucide-react';
import RepoDetailModal from '@/components/repo-detail-modal';
import { Progress } from '@/components/ui/progress';
import { ExportButtons } from '@/components/ui/export-buttons';

interface Props {
  repos: Repository[];
}

export default function DeploymentTable({ repos }: Props) {
  const [search, setSearch] = useState('');
  const [selectedRepo, setSelectedRepo] = useState<Repository | null>(null);

  const filteredRepos = repos?.filter?.((r) =>
    r?.name?.toLowerCase?.()?.includes?.(search?.toLowerCase?.())
  ) ?? [];

  const getReadinessColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-400';
    if (percentage >= 50) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <>
      <Card className="bg-slate-900/50 border-slate-800 shadow-lg">
        <CardHeader>
          <CardTitle className="text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-400" />
              Repositórios ({filteredRepos?.length ?? 0})
            </div>
            <div className="flex items-center gap-4">
              <ExportButtons 
                data={filteredRepos.map(r => ({
                  nome: r.name,
                  deployment_readiness: r.deploymentReadiness,
                  maturity_score: r.maturityScore,
                  profit_potential: r.profitPotentialScore,
                  effort_weeks: r.effortWeeks,
                  risk_level: r.riskLevel,
                  kanban_column: r.kanbanColumn,
                }))}
                filename="deployment-readiness"
                columns={[
                  { key: 'nome', label: 'Nome' },
                  { key: 'deployment_readiness', label: 'DR%' },
                  { key: 'maturity_score', label: 'Maturidade' },
                  { key: 'profit_potential', label: 'Profit Potential' },
                  { key: 'effort_weeks', label: 'Esforço (semanas)' },
                  { key: 'risk_level', label: 'Risco' },
                  { key: 'kanban_column', label: 'Kanban' },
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
              const checklist = repo?.deploymentChecklist ?? {};
              const totalItems = Object.keys(checklist)?.length ?? 0;
              const completedItems = Object.values(checklist)?.filter?.(
                (item: any) => (item?.score ?? 0) === (item?.max ?? 0)
              )?.length ?? 0;

              return (
                <div
                  key={repo?.id}
                  onClick={() => setSelectedRepo(repo)}
                  className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-blue-500/50 transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="text-white font-medium mb-1">{repo?.name}</h4>
                      <p className="text-sm text-slate-400 line-clamp-1">
                        {repo?.description}
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <div className={`text-2xl font-bold ${getReadinessColor(repo?.deploymentReadiness ?? 0)}`}>
                        {repo?.deploymentReadiness ?? 0}%
                      </div>
                      <div className="text-xs text-slate-500">
                        {completedItems}/{totalItems} checks
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Progress 
                      value={repo?.deploymentReadiness ?? 0} 
                      className="h-2"
                      indicatorClassName={getProgressColor(repo?.deploymentReadiness ?? 0)}
                    />
                    
                    {Object.entries(checklist)?.slice?.(0, 3)?.map?.(([key, value]: [string, any]) => {
                      const missing = value?.missing?.length ?? 0;
                      return (
                        <div key={key} className="flex items-center justify-between text-xs">
                          <span className="text-slate-400">{key}</span>
                          <div className="flex items-center gap-1">
                            {missing > 0 && (
                              <span className="text-red-400 flex items-center gap-1">
                                <AlertCircle className="h-3 w-3" />
                                {missing} faltam
                              </span>
                            )}
                            <span className="text-slate-300">
                              {value?.score ?? 0}/{value?.max ?? 0}
                            </span>
                          </div>
                        </div>
                      );
                    }) ?? []}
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
