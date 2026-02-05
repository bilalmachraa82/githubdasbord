import { prisma } from '@/lib/db';
import MaturityOverview from '@/components/maturity/maturity-overview';
import MaturityTable from '@/components/maturity/maturity-table';

export const dynamic = 'force-dynamic';

export default async function MaturityPage() {
  const repos = await prisma.repository.findMany({
    where: { isArchived: false },
    orderBy: { maturityScore: 'desc' },
  });

  const avgMaturity = await prisma.repository.aggregate({
    _avg: { maturityScore: true },
    where: { isArchived: false },
  });

  const highMaturity = repos?.filter?.((r) => (r?.maturityScore ?? 0) >= 70)?.length ?? 0;
  const needsImprovement = repos?.filter?.((r) => (r?.maturityScore ?? 0) < 40)?.length ?? 0;

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Maturidade 2026</h1>
        <p className="text-slate-400">Standards modernos de desenvolvimento e operações</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 rounded-lg bg-purple-500/10 border border-purple-500/30">
          <div className="text-purple-400 text-sm font-medium mb-1">Média Geral</div>
          <div className="text-3xl font-bold text-white">
            {avgMaturity?._avg?.maturityScore?.toFixed?.(0) ?? 0}/100
          </div>
          <div className="text-xs text-slate-400 mt-1">Score de maturidade</div>
        </div>

        <div className="p-6 rounded-lg bg-green-500/10 border border-green-500/30">
          <div className="text-green-400 text-sm font-medium mb-1">Alta Maturidade</div>
          <div className="text-3xl font-bold text-white">{highMaturity}</div>
          <div className="text-xs text-slate-400 mt-1">≥ 70 score</div>
        </div>

        <div className="p-6 rounded-lg bg-orange-500/10 border border-orange-500/30">
          <div className="text-orange-400 text-sm font-medium mb-1">Precisa Melhorias</div>
          <div className="text-3xl font-bold text-white">{needsImprovement}</div>
          <div className="text-xs text-slate-400 mt-1">&lt; 40 score</div>
        </div>
      </div>

      <MaturityOverview repos={repos} />

      <MaturityTable repos={repos} />
    </div>
  );
}
