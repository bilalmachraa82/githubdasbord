import { prisma } from '@/lib/db';
import MarketSegments from '@/components/market/market-segments';
import MarketTable from '@/components/market/market-table';

export const dynamic = 'force-dynamic';

export default async function MarketPage() {
  const repos = await prisma.repository.findMany({
    where: { 
      isArchived: false,
      profitPotentialScore: { gt: 0 },
    },
    orderBy: { profitPotentialScore: 'desc' },
  });

  // Count segments
  const segmentCounts: { [key: string]: number } = {};
  repos?.forEach?.((repo) => {
    const segments = repo?.segments as string[] ?? [];
    segments?.forEach?.((seg) => {
      segmentCounts[seg] = (segmentCounts?.[seg] ?? 0) + 1;
    });
  });

  const topSegments = Object.entries(segmentCounts)
    ?.sort?.((a, b) => b[1] - a[1])
    ?.slice?.(0, 10)
    ?.map?.(([name, count]) => ({ name, count })) ?? [];

  const avgProfit = repos?.reduce?.((sum, r) => sum + (r?.profitPotentialScore ?? 0), 0) / (repos?.length ?? 1) ?? 0;
  const highValueCount = repos?.filter?.((r) => (r?.profitPotentialScore ?? 0) >= 70)?.length ?? 0;

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Mercado PME Portugal</h1>
        <p className="text-slate-400">Segmentos, pricing e oportunidades de monetização</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 rounded-lg bg-blue-500/10 border border-blue-500/30">
          <div className="text-blue-400 text-sm font-medium mb-1">Média Profit Score</div>
          <div className="text-3xl font-bold text-white">{avgProfit?.toFixed?.(0) ?? 0}/100</div>
          <div className="text-xs text-slate-400 mt-1">Potencial de lucro</div>
        </div>

        <div className="p-6 rounded-lg bg-green-500/10 border border-green-500/30">
          <div className="text-green-400 text-sm font-medium mb-1">Alto Valor</div>
          <div className="text-3xl font-bold text-white">{highValueCount}</div>
          <div className="text-xs text-slate-400 mt-1">≥ 70 profit score</div>
        </div>

        <div className="p-6 rounded-lg bg-purple-500/10 border border-purple-500/30">
          <div className="text-purple-400 text-sm font-medium mb-1">Segmentos Ativos</div>
          <div className="text-3xl font-bold text-white">{Object.keys(segmentCounts)?.length ?? 0}</div>
          <div className="text-xs text-slate-400 mt-1">Diferentes mercados</div>
        </div>
      </div>

      <MarketSegments segments={topSegments} />

      <MarketTable repos={repos} />
    </div>
  );
}
