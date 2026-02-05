import { prisma } from '@/lib/db';
import DraggableKanbanBoard from '@/components/kanban/draggable-kanban-board';

export const dynamic = 'force-dynamic';

const KANBAN_COLUMNS = [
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

export default async function KanbanPage() {
  const repos = await prisma.repository.findMany({
    orderBy: { priorityScore: 'desc' },
  });

  const kanbanData = KANBAN_COLUMNS.map((column) => ({
    id: column,
    title: column,
    repos: repos?.filter?.((r) => r?.kanbanColumn === column) ?? [],
  }));

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Kanban Portfolio</h1>
        <p className="text-slate-400">Workflow de 10 colunas com {repos?.length ?? 0} repositórios</p>
      </div>

      <DraggableKanbanBoard columns={kanbanData} />
    </div>
  );
}
