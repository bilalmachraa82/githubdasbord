'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Shield } from 'lucide-react';

interface Repo {
  name: string;
  profitPotentialScore?: number;
  priorityScore?: number;
  deploymentReadiness?: number;
  effortWeeks?: number;
  riskLevel?: string;
  kanbanColumn?: string;
}

interface Props {
  title: string;
  repos: Repo[];
  scoreKey: 'profitPotentialScore' | 'priorityScore';
}

export default function TopRepositories({ title, repos, scoreKey }: Props) {
  return (
    <Card className="bg-slate-900/50 border-slate-800 shadow-lg">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-blue-400" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {repos?.map?.((repo, index) => (
            <div
              key={repo?.name ?? index}
              className="p-3 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-blue-500/50 transition-all"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="font-medium text-white text-sm">{repo?.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Shield className="h-3 w-3 text-green-400" />
                    <span className="text-xs text-slate-400">
                      DR: {repo?.deploymentReadiness ?? 0}%
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-blue-400">
                    {repo?.[scoreKey] ?? 0}
                  </div>
                  <div className="text-xs text-slate-500">score</div>
                </div>
              </div>
            </div>
          )) ?? []}
        </div>
      </CardContent>
    </Card>
  );
}
