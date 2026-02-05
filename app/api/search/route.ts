import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

// GET /api/search?q=termo - Pesquisa repos por nome ou descrição
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    if (!query || query.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Query must be at least 2 characters' },
        { status: 400 }
      );
    }

    const repos = await prisma.repository.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
          { jobToBeDone: { contains: query, mode: 'insensitive' } },
        ],
      },
      orderBy: { priorityScore: 'desc' },
      take: 20,
      select: {
        id: true,
        name: true,
        url: true,
        description: true,
        kanbanColumn: true,
        deploymentReadiness: true,
        profitPotentialScore: true,
        priorityScore: true,
        effortWeeks: true,
        riskLevel: true,
        jobToBeDone: true,
      },
    });

    return NextResponse.json({
      success: true,
      query,
      count: repos.length,
      data: repos,
    });
  } catch (error) {
    console.error('Error searching repos:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to search repositories' },
      { status: 500 }
    );
  }
}
