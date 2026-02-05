import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

// GET /api/rankings - Rankings Top 10
export async function GET() {
  try {
    const selectFields = {
      id: true,
      name: true,
      url: true,
      description: true,
      deploymentReadiness: true,
      profitPotentialScore: true,
      priorityScore: true,
      quickWinScore: true,
      roiScore: true,
      effortWeeks: true,
      riskLevel: true,
      kanbanColumn: true,
    };

    const [topPriority, topQuickWins, topROI, topDeploymentReady, topProfit, toArchive] = await Promise.all([
      // Top 10 por Priority Score
      prisma.repository.findMany({
        where: { isArchived: false },
        orderBy: { priorityScore: 'desc' },
        take: 10,
        select: selectFields,
      }),
      // Top 10 Quick Wins (alto quickWinScore, baixo esforço)
      prisma.repository.findMany({
        where: { isArchived: false, effortWeeks: { lte: 8 } },
        orderBy: { quickWinScore: 'desc' },
        take: 10,
        select: selectFields,
      }),
      // Top 10 por ROI
      prisma.repository.findMany({
        where: { isArchived: false },
        orderBy: { roiScore: 'desc' },
        take: 10,
        select: selectFields,
      }),
      // Top 10 mais prontos para deploy
      prisma.repository.findMany({
        where: { isArchived: false },
        orderBy: { deploymentReadiness: 'desc' },
        take: 10,
        select: selectFields,
      }),
      // Top 10 maior potencial de lucro
      prisma.repository.findMany({
        where: { isArchived: false },
        orderBy: { profitPotentialScore: 'desc' },
        take: 10,
        select: selectFields,
      }),
      // Top 10 candidatos a arquivar (baixo priority, arquivados ou inativos)
      prisma.repository.findMany({
        where: { OR: [{ isArchived: true }, { priorityScore: { lt: 20 } }] },
        orderBy: { priorityScore: 'asc' },
        take: 10,
        select: selectFields,
      }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        topPriority: { title: 'Top 10 Prioridade', description: 'Repos com maior priority score', repos: topPriority },
        topQuickWins: { title: 'Top 10 Quick Wins', description: 'Alto retorno, baixo esforço (<8 semanas)', repos: topQuickWins },
        topROI: { title: 'Top 10 ROI', description: 'Melhor retorno sobre investimento', repos: topROI },
        topDeploymentReady: { title: 'Top 10 Deployment Ready', description: 'Mais prontos para produção', repos: topDeploymentReady },
        topProfit: { title: 'Top 10 Profit Potential', description: 'Maior potencial de lucro PT PME', repos: topProfit },
        toArchive: { title: 'Top 10 para Arquivar', description: 'Baixo potencial ou inativos', repos: toArchive },
      },
    });
  } catch (error) {
    console.error('Error fetching rankings:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch rankings' },
      { status: 500 }
    );
  }
}
