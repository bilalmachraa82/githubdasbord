import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

// GET /api/repos/[id] - Detalhes de um repositório
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const repo = await prisma.repository.findUnique({
      where: { id: params.id },
    });

    if (!repo) {
      return NextResponse.json(
        { success: false, error: 'Repository not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: repo,
    });
  } catch (error) {
    console.error('Error fetching repo:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch repository' },
      { status: 500 }
    );
  }
}
