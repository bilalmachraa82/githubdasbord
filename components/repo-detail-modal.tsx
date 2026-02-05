'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Repository } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Shield,
  TrendingUp,
  Clock,
  AlertTriangle,
  Target,
  Package,
  Code,
} from 'lucide-react';

interface Props {
  repo: Repository;
  isOpen: boolean;
  onClose: () => void;
}

export default function RepoDetailModal({ repo, isOpen, onClose }: Props) {
  const checklist = repo?.deploymentChecklist ?? {};
  const maturity = repo?.maturityBreakdown ?? {};
  const technical = repo?.technical ?? {};

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] bg-slate-900 border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-2xl text-white">{repo?.name}</DialogTitle>
          <p className="text-slate-400 text-sm mt-1">{repo?.description}</p>
        </DialogHeader>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="deployment">Deployment</TabsTrigger>
            <TabsTrigger value="maturity">Maturidade</TabsTrigger>
            <TabsTrigger value="monetization">Monetização</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[60vh] mt-4">
            <TabsContent value="overview" className="space-y-4 pr-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="h-4 w-4 text-green-400" />
                    <span className="text-sm text-slate-400">Deployment Readiness</span>
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {repo?.deploymentReadiness ?? 0}%
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-purple-400" />
                    <span className="text-sm text-slate-400">Profit Potential</span>
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {repo?.profitPotentialScore ?? 0}/100
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-blue-400" />
                    <span className="text-sm text-slate-400">Esforço Estimado</span>
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {repo?.effortWeeks ?? 0} semanas
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-400" />
                    <span className="text-sm text-slate-400">Nível de Risco</span>
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {repo?.riskLevel ?? 'N/A'}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                <h4 className="text-white font-medium mb-2 flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  Scores
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <div className="text-xs text-slate-400">Priority</div>
                    <div className="text-lg font-bold text-white">{repo?.priorityScore?.toFixed?.(1) ?? 0}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Quick Win</div>
                    <div className="text-lg font-bold text-white">{repo?.quickWinScore?.toFixed?.(1) ?? 0}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">ROI</div>
                    <div className="text-lg font-bold text-white">{repo?.roiScore?.toFixed?.(1) ?? 0}</div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="deployment" className="space-y-3 pr-4">
              <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                <h4 className="text-white font-medium mb-3">Checklist de Deployment</h4>
                <div className="space-y-2">
                  {Object.entries(checklist)?.map?.(([key, value]: [string, any]) => (
                    <div key={key} className="p-2 rounded bg-slate-900/50">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-slate-300">{key}</span>
                        <span className="text-sm font-medium text-blue-400">
                          {value?.score ?? 0}/{value?.max ?? 0}
                        </span>
                      </div>
                      {value?.missing?.length > 0 && (
                        <ul className="mt-1 space-y-1">
                          {value?.missing?.map?.((item: string, idx: number) => (
                            <li key={idx} className="text-xs text-red-400">
                              ✖ {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )) ?? []}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="maturity" className="space-y-3 pr-4">
              <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="h-5 w-5 text-purple-400" />
                  <h4 className="text-white font-medium">Maturidade 2026</h4>
                  <span className="ml-auto text-2xl font-bold text-white">
                    {repo?.maturityScore ?? 0}/100
                  </span>
                </div>
                <div className="space-y-2">
                  {Object.entries(maturity)?.map?.(([key, value]: [string, any]) => (
                    <div key={key} className="p-2 rounded bg-slate-900/50">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-300">{key}</span>
                        <span className="text-sm font-medium text-purple-400">
                          {value ?? 0}
                        </span>
                      </div>
                    </div>
                  )) ?? []}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="monetization" className="space-y-3 pr-4">
              <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                <h4 className="text-white font-medium mb-3">Segmentos de Mercado</h4>
                <div className="flex flex-wrap gap-2">
                  {(repo?.segments as string[])?.map?.((segment, idx) => (
                    <Badge key={idx} variant="secondary" className="bg-blue-500/20 text-blue-300">
                      {segment}
                    </Badge>
                  )) ?? []}
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                <h4 className="text-white font-medium mb-3">Pricing Strategy</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Setup Fee</div>
                    <div className="text-lg font-bold text-white">
                      €{repo?.setupFeeMin ?? 0} - €{repo?.setupFeeMax ?? 0}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Manutenção Mensal</div>
                    <div className="text-lg font-bold text-white">
                      €{repo?.maintenanceMonthlyMin ?? 0} - €{repo?.maintenanceMonthlyMax ?? 0}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                <h4 className="text-white font-medium mb-2">Job to be Done</h4>
                <p className="text-sm text-slate-300">{repo?.jobToBeDone}</p>
              </div>

              {(repo?.risks as string[])?.length > 0 && (
                <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                  <h4 className="text-white font-medium mb-2">Riscos</h4>
                  <ul className="space-y-1">
                    {(repo?.risks as string[])?.map?.((risk, idx) => (
                      <li key={idx} className="text-sm text-red-400 flex items-start gap-2">
                        <AlertTriangle className="h-3 w-3 mt-0.5" />
                        {risk}
                      </li>
                    )) ?? []}
                  </ul>
                </div>
              )}
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
