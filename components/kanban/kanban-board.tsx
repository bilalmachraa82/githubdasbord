'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import KanbanCard from './kanban-card';
import { Repository } from '@/lib/types';

interface Column {
  id: string;
  title: string;
  repos: Repository[];
}

interface Props {
  columns: Column[];
}

export default function KanbanBoard({ columns }: Props) {
  return (
    <ScrollArea className="w-full">
      <div className="flex gap-4 pb-4" style={{ width: 'max-content' }}>
        {columns?.map?.((column) => (
          <div key={column?.id} className="w-80 flex-shrink-0">
            <Card className="bg-slate-900/50 border-slate-800 shadow-lg h-full">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-lg flex items-center justify-between">
                  <span>{column?.title}</span>
                  <span className="text-sm font-normal text-slate-400">
                    {column?.repos?.length ?? 0}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-[calc(100vh-250px)] overflow-y-auto pr-2">
                  {column?.repos?.map?.((repo) => (
                    <KanbanCard key={repo?.id} repo={repo} />
                  )) ?? []}
                </div>
              </CardContent>
            </Card>
          </div>
        )) ?? []}
      </div>
    </ScrollArea>
  );
}
