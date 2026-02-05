import { prisma } from '@/lib/db';
import OverviewStats from '@/components/dashboard/overview-stats';
import TopRepositories from '@/components/dashboard/top-repositories';
import QuickActions from '@/components/dashboard/quick-actions';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const [totalRepos, archivedCount, avgDeployment, avgMaturity] = await Promise.all([
    prisma.repository.count(),
    prisma.repository.count({ where: { isArchived: true } }),
    prisma.repository.aggregate({
      _avg: { deploymentReadiness: true },
    }),
    prisma.repository.aggregate({
      _avg: { maturityScore: true },
    }),
  ]);

  const topByProfit = await prisma.repository.findMany({
    orderBy: { profitPotentialScore: 'desc' },
    take: 5,
    select: {
      name: true,
      profitPotentialScore: true,
      deploymentReadiness: true,
      effortWeeks: true,
      riskLevel: true,
    },
  });

  const topByPriority = await prisma.repository.findMany({
    orderBy: { priorityScore: 'desc' },
    take: 5,
    select: {
      name: true,
      priorityScore: true,
      deploymentReadiness: true,
      kanbanColumn: true,
    },
  });

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Portfolio Overview</h1>
        <p className="text-slate-400">Análise completa de 70 repositórios GitHub</p>
      </div>

      <OverviewStats
        totalRepos={totalRepos}
        archivedCount={archivedCount}
        avgDeployment={avgDeployment?._avg?.deploymentReadiness ?? 0}
        avgMaturity={avgMaturity?._avg?.maturityScore ?? 0}
      />

      <div className="grid lg:grid-cols-2 gap-8">
        <TopRepositories
          title="Top 5 - Profit Potential"
          repos={topByProfit}
          scoreKey="profitPotentialScore"
        />
        <TopRepositories
          title="Top 5 - Priority Score"
          repos={topByPriority}
          scoreKey="priorityScore"
        />
      </div>

      <QuickActions />
    </div>
  );
}
