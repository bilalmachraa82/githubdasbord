'use client';

import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Repository } from '@/lib/types';
import DraggableKanbanCard from './draggable-kanban-card';
import { useToast } from '@/hooks/use-toast';

interface Column {
  id: string;
  title: string;
  repos: Repository[];
}

interface Props {
  columns: Column[];
}

export default function DraggableKanbanBoard({ columns: initialColumns }: Props) {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [activeRepo, setActiveRepo] = useState<Repository | null>(null);
  const { toast } = useToast();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor)
  );

  const findColumnByRepoId = (repoId: string): Column | undefined => {
    return columns.find((col) => col.repos.some((r) => r.id === repoId));
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const column = findColumnByRepoId(active.id as string);
    if (column) {
      const repo = column.repos.find((r) => r.id === active.id);
      if (repo) setActiveRepo(repo);
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveRepo(null);

    if (!over) return;

    const activeRepoId = active.id as string;
    const overId = over.id as string;

    // Find source column
    const sourceColumn = findColumnByRepoId(activeRepoId);
    if (!sourceColumn) return;

    // Determine destination column
    let destColumn: Column | undefined;
    let destColumnId: string;

    // Check if dropping on a column or on a repo
    const isOverColumn = columns.some((col) => col.id === overId);
    if (isOverColumn) {
      destColumn = columns.find((col) => col.id === overId);
      destColumnId = overId;
    } else {
      destColumn = findColumnByRepoId(overId);
      destColumnId = destColumn?.id || sourceColumn.id;
    }

    if (!destColumn) return;

    // If same column, no change needed
    if (sourceColumn.id === destColumnId) return;

    // Find the repo being moved
    const movedRepo = sourceColumn.repos.find((r) => r.id === activeRepoId);
    if (!movedRepo) return;

    // Optimistically update UI
    setColumns((prevColumns) =>
      prevColumns.map((col) => {
        if (col.id === sourceColumn.id) {
          return {
            ...col,
            repos: col.repos.filter((r) => r.id !== activeRepoId),
          };
        }
        if (col.id === destColumnId) {
          return {
            ...col,
            repos: [...col.repos, { ...movedRepo, kanbanColumn: destColumn!.title }],
          };
        }
        return col;
      })
    );

    // Update backend
    try {
      const response = await fetch(`/api/repos/${activeRepoId}/kanban`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kanbanColumn: destColumn.title }),
      });

      if (!response.ok) {
        throw new Error('Failed to update');
      }

      toast({
        title: 'Repo movido',
        description: `${movedRepo.name} movido para ${destColumn.title}`,
      });
    } catch (error) {
      // Revert on error
      setColumns(initialColumns);
      toast({
        title: 'Erro',
        description: 'Não foi possível mover o repo. Tente novamente.',
        variant: 'destructive',
      });
    }
  };

  const getColumnColor = (title: string) => {
    const colors: Record<string, string> = {
      'Intake': 'border-slate-500',
      'Backlog': 'border-gray-500',
      'Next': 'border-blue-500',
      'In Progress': 'border-yellow-500',
      'Blocked': 'border-red-500',
      'Review': 'border-purple-500',
      'Ready to Deploy': 'border-green-500',
      'Deployed': 'border-emerald-500',
      'Maintenance': 'border-orange-500',
      'Archived': 'border-slate-700',
    };
    return colors[title] || 'border-slate-600';
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <ScrollArea className="w-full">
        <div className="flex gap-4 pb-4 min-w-max">
          {columns.map((column) => (
            <div key={column.id} className="flex-shrink-0 w-80">
              <Card className={`bg-slate-900/50 border-2 ${getColumnColor(column.title)} shadow-lg h-full`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-sm flex items-center justify-between">
                    <span>{column.title}</span>
                    <span className="bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full text-xs">
                      {column.repos.length}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <SortableContext
                    id={column.id}
                    items={column.repos.map((r) => r.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <div className="space-y-2 min-h-[200px]">
                      {column.repos.map((repo) => (
                        <DraggableKanbanCard key={repo.id} repo={repo} />
                      ))}
                    </div>
                  </SortableContext>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      <DragOverlay>
        {activeRepo ? <DraggableKanbanCard repo={activeRepo} isOverlay /> : null}
      </DragOverlay>
    </DndContext>
  );
}
