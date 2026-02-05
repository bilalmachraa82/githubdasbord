import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

// GET /api/repos - Lista todos os repositórios
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '100');
    const offset = parseInt(searchParams.get('offset') || '0');
    const sortBy = searchParams.get('sortBy') || 'priorityScore';
    const order = searchParams.get('order') || 'desc';
    const kanbanColumn = searchParams.get('kanbanColumn');
    const minProfit = searchParams.get('minProfit');
    const minReadiness = searchParams.get('minReadiness');

    const where: any = {};
    if (kanbanColumn) where.kanbanColumn = kanbanColumn;
    if (minProfit) where.profitPotentialScore = { gte: parseInt(minProfit) };
    if (minReadiness) where.deploymentReadiness = { gte: parseInt(minReadiness) };

    const repos = await prisma.repository.findMany({
      where,
      orderBy: { [sortBy]: order },
      take: limit,
      skip: offset,
      select: {
        id: true,
        name: true,
        url: true,
        description: true,
        classification: true,
        kanbanColumn: true,
        actionCategory: true,
        deploymentReadiness: true,
        profitPotentialScore: true,
        priorityScore: true,
        quickWinScore: true,
        roiScore: true,
        maturityScore: true,
        effortWeeks: true,
        riskLevel: true,
        segments: true,
        jobToBeDone: true,
        setupFeeMin: true,
        setupFeeMax: true,
        maintenanceMonthlyMin: true,
        maintenanceMonthlyMax: true,
        isArchived: true,
      },
    });

    const total = await prisma.repository.count({ where });

    return NextResponse.json({
      success: true,
      data: repos,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + repos.length < total,
      },
    });
  } catch (error) {
    console.error('Error fetching repos:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch repositories' },
      { status: 500 }
    );
  }
}
