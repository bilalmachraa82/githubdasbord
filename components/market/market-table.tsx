'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Repository } from '@/lib/types';
import { Search, TrendingUp, DollarSign, AlertTriangle } from 'lucide-react';
import RepoDetailModal from '@/components/repo-detail-modal';
import { Badge } from '@/components/ui/badge';
import { ExportButtons } from '@/components/ui/export-buttons';

interface Props {
  repos: Repository[];
}

export default function MarketTable({ repos }: Props) {
  const [search, setSearch] = useState('');
  const [selectedRepo, setSelectedRepo] = useState<Repository | null>(null);

  const filteredRepos = repos?.filter?.((r) =>
    r?.name?.toLowerCase?.()?.includes?.(search?.toLowerCase?.())
  ) ?? [];

  return (
    <>
      <Card className="bg-slate-900/50 border-slate-800 shadow-lg">
        <CardHeader>
          <CardTitle className="text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-400" />
              Oportunidades de Monetização ({filteredRepos?.length ?? 0})
            </div>
            <div className="flex items-center gap-4">
              <ExportButtons 
                data={filteredRepos.map(r => ({
                  nome: r.name,
                  profit_potential: r.profitPotentialScore,
                  job_to_be_done: r.jobToBeDone,
                  setup_fee_min: r.setupFeeMin,
                  setup_fee_max: r.setupFeeMax,
                  maintenance_min: r.maintenanceMonthlyMin,
                  maintenance_max: r.maintenanceMonthlyMax,
                  segments: (r.segments as string[])?.join(', '),
                  effort_weeks: r.effortWeeks,
                }))}
                filename="mercado-pt-pme"
                columns={[
                  { key: 'nome', label: 'Nome' },
                  { key: 'profit_potential', label: 'Profit Potential' },
                  { key: 'job_to_be_done', label: 'Job to be Done' },
                  { key: 'setup_fee_min', label: 'Setup Fee Min (€)' },
                  { key: 'setup_fee_max', label: 'Setup Fee Max (€)' },
                  { key: 'maintenance_min', label: 'Manutenção Min (€/mês)' },
                  { key: 'maintenance_max', label: 'Manutenção Max (€/mês)' },
                  { key: 'segments', label: 'Segmentos' },
                  { key: 'effort_weeks', label: 'Esforço (semanas)' },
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
            {filteredRepos?.map?.((repo) => (
              <div
                key={repo?.id}
                onClick={() => setSelectedRepo(repo)}
                className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-blue-500/50 transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="text-white font-medium mb-1">{repo?.name}</h4>
                    <p className="text-sm text-slate-400 line-clamp-2 mb-2">
                      {repo?.jobToBeDone}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {(repo?.segments as string[])?.slice?.(0, 3)?.map?.((seg, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-blue-500/20 text-blue-300 text-xs">
                          {seg}
                        </Badge>
                      )) ?? []}
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-2xl font-bold text-blue-400">
                      {repo?.profitPotentialScore ?? 0}
                    </div>
                    <div className="text-xs text-slate-500">Profit Score</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-3 border-t border-slate-700">
                  <div>
                    <div className="flex items-center gap-1 text-xs text-slate-400 mb-1">
                      <DollarSign className="h-3 w-3" />
                      Setup Fee
                    </div>
                    <div className="text-sm font-medium text-white">
                      €{repo?.setupFeeMin ?? 0} - €{repo?.setupFeeMax ?? 0}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1 text-xs text-slate-400 mb-1">
                      <DollarSign className="h-3 w-3" />
                      Manutenção/mês
                    </div>
                    <div className="text-sm font-medium text-white">
                      €{repo?.maintenanceMonthlyMin ?? 0} - €{repo?.maintenanceMonthlyMax ?? 0}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1 text-xs text-slate-400 mb-1">
                      <AlertTriangle className="h-3 w-3" />
                      Riscos
                    </div>
                    <div className="text-sm font-medium text-red-400">
                      {(repo?.risks as string[])?.length ?? 0} identificados
                    </div>
                  </div>
                </div>
              </div>
            )) ?? []}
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
