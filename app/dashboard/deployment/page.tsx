import { prisma } from '@/lib/db';
import DeploymentTable from '@/components/deployment/deployment-table';

export const dynamic = 'force-dynamic';

export default async function DeploymentPage() {
  const repos = await prisma.repository.findMany({
    where: { isArchived: false },
    orderBy: { deploymentReadiness: 'asc' },
  });

  const avgReadiness = await prisma.repository.aggregate({
    _avg: { deploymentReadiness: true },
    where: { isArchived: false },
  });

  const readyCount = repos?.filter?.((r) => (r?.deploymentReadiness ?? 0) >= 80)?.length ?? 0;
  const needsWorkCount = repos?.filter?.((r) => (r?.deploymentReadiness ?? 0) < 50)?.length ?? 0;

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Deployment Readiness</h1>
        <p className="text-slate-400">Análise detalhada de prontidão para deploy</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 rounded-lg bg-green-500/10 border border-green-500/30">
          <div className="text-green-400 text-sm font-medium mb-1">Ready to Deploy</div>
          <div className="text-3xl font-bold text-white">{readyCount}</div>
          <div className="text-xs text-slate-400 mt-1">≥ 80% prontidão</div>
        </div>

        <div className="p-6 rounded-lg bg-blue-500/10 border border-blue-500/30">
          <div className="text-blue-400 text-sm font-medium mb-1">Média Geral</div>
          <div className="text-3xl font-bold text-white">
            {avgReadiness?._avg?.deploymentReadiness?.toFixed?.(1) ?? 0}%
          </div>
          <div className="text-xs text-slate-400 mt-1">Todos repositórios ativos</div>
        </div>

        <div className="p-6 rounded-lg bg-red-500/10 border border-red-500/30">
          <div className="text-red-400 text-sm font-medium mb-1">Precisa de Trabalho</div>
          <div className="text-3xl font-bold text-white">{needsWorkCount}</div>
          <div className="text-xs text-slate-400 mt-1">&lt; 50% prontidão</div>
        </div>
      </div>

      <DeploymentTable repos={repos} />
    </div>
  );
}
