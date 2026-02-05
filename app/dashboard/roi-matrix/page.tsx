import { prisma } from '@/lib/db';
import ROIScatterChart from '@/components/roi/roi-scatter-chart';
import ROITable from '@/components/roi/roi-table';

export const dynamic = 'force-dynamic';

export default async function ROIMatrixPage() {
  const repos = await prisma.repository.findMany({
    where: { isArchived: false },
    orderBy: { roiScore: 'desc' },
  });

  const chartData = repos?.map?.((r) => ({
    name: r?.name ?? '',
    effortWeeks: r?.effortWeeks ?? 0,
    profitPotential: r?.profitPotentialScore ?? 0,
    riskLevel: r?.riskLevel ?? '',
    deploymentReadiness: r?.deploymentReadiness ?? 0,
  })) ?? [];

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">ROI Matrix</h1>
        <p className="text-slate-400">Esforço vs Potencial de Lucro - Decisões Estratégicas</p>
      </div>

      <ROIScatterChart data={chartData} />

      <ROITable repos={repos} />
    </div>
  );
}
