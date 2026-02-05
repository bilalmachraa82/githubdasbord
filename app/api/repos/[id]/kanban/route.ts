import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

// PATCH /api/repos/[id]/kanban - Atualiza a coluna Kanban de um repositório
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { kanbanColumn } = await request.json();

    if (!kanbanColumn) {
      return NextResponse.json(
        { success: false, error: 'kanbanColumn is required' },
        { status: 400 }
      );
    }

    const validColumns = [
      'Intake',
      'Backlog',
      'Next',
      'In Progress',
      'Blocked',
      'Review',
      'Ready to Deploy',
      'Deployed',
      'Maintenance',
      'Archived',
    ];

    if (!validColumns.includes(kanbanColumn)) {
      return NextResponse.json(
        { success: false, error: 'Invalid kanbanColumn value' },
        { status: 400 }
      );
    }

    const repo = await prisma.repository.update({
      where: { id: params.id },
      data: { kanbanColumn },
    });

    return NextResponse.json({
      success: true,
      data: repo,
    });
  } catch (error) {
    console.error('Error updating kanban column:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update kanban column' },
      { status: 500 }
    );
  }
}
