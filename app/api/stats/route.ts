import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

// GET /api/stats - Estatísticas agregadas do portfólio
export async function GET() {
  try {
    const totalRepos = await prisma.repository.count();
    const archivedRepos = await prisma.repository.count({ where: { isArchived: true } });
    const activeRepos = totalRepos - archivedRepos;

    const avgStats = await prisma.repository.aggregate({
      where: { isArchived: false },
      _avg: {
        deploymentReadiness: true,
        maturityScore: true,
        profitPotentialScore: true,
        priorityScore: true,
        effortWeeks: true,
      },
    });

    const byKanban = await prisma.repository.groupBy({
      by: ['kanbanColumn'],
      _count: { id: true },
    });

    const byRisk = await prisma.repository.groupBy({
      by: ['riskLevel'],
      where: { isArchived: false },
      _count: { id: true },
    });

    const byCategory = await prisma.repository.groupBy({
      by: ['actionCategory'],
      where: { isArchived: false },
      _count: { id: true },
    });

    return NextResponse.json({
      success: true,
      data: {
        totals: {
          total: totalRepos,
          active: activeRepos,
          archived: archivedRepos,
        },
        averages: {
          deploymentReadiness: Math.round((avgStats._avg.deploymentReadiness || 0) * 10) / 10,
          maturityScore: Math.round((avgStats._avg.maturityScore || 0) * 10) / 10,
          profitPotentialScore: Math.round((avgStats._avg.profitPotentialScore || 0) * 10) / 10,
          priorityScore: Math.round((avgStats._avg.priorityScore || 0) * 10) / 10,
          effortWeeks: Math.round((avgStats._avg.effortWeeks || 0) * 10) / 10,
        },
        distribution: {
          byKanbanColumn: byKanban.map(k => ({ column: k.kanbanColumn, count: k._count.id })),
          byRiskLevel: byRisk.map(r => ({ risk: r.riskLevel, count: r._count.id })),
          byActionCategory: byCategory.map(c => ({ category: c.actionCategory, count: c._count.id })),
        },
      },
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch statistics' },
      { status: 500 }
    );
  }
}
