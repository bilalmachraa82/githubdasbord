'use client';

import { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card } from '@/components/ui/card';
import { Repository } from '@/lib/types';
import { Shield, TrendingUp, Clock, AlertTriangle, GripVertical } from 'lucide-react';
import RepoDetailModal from '@/components/repo-detail-modal';

interface Props {
  repo: Repository;
  isOverlay?: boolean;
}

export default function DraggableKanbanCard({ repo, isOverlay }: Props) {
  const [showModal, setShowModal] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: repo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const getRiskColor = (risk: string) => {
    const riskLower = risk?.toLowerCase?.() ?? '';
    if (riskLower === 'baixo' || riskLower === 'low') return 'text-green-400';
    if (riskLower === 'médio' || riskLower === 'medium') return 'text-yellow-400';
    return 'text-red-400';
  };

  const recommendations = repo?.recommendations as any;
  const topActions = recommendations?.top_3_actions ?? recommendations?.technical?.slice?.(0, 3) ?? [];

  return (
    <>
      <Card
        ref={setNodeRef}
        style={style}
        className={`bg-slate-800/80 border-slate-700 p-3 cursor-pointer hover:border-blue-500/50 transition-all ${
          isOverlay ? 'shadow-2xl ring-2 ring-blue-500' : ''
        } ${isDragging ? 'shadow-lg' : ''}`}
      >
        <div className="flex items-start gap-2">
          {/* Drag Handle */}
          <div
            {...attributes}
            {...listeners}
            className="cursor-grab active:cursor-grabbing p-1 -ml-1 text-slate-500 hover:text-slate-300"
          >
            <GripVertical className="h-4 w-4" />
          </div>

          {/* Content */}
          <div className="flex-1" onClick={() => setShowModal(true)}>
            <h4 className="text-white font-medium text-sm mb-2 line-clamp-1">{repo?.name}</h4>

            <div className="grid grid-cols-2 gap-2 text-xs mb-2">
              <div className="flex items-center gap-1">
                <Shield className="h-3 w-3 text-green-400" />
                <span className="text-slate-400">DR:</span>
                <span className="text-white font-medium">{repo?.deploymentReadiness ?? 0}%</span>
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3 text-purple-400" />
                <span className="text-slate-400">Profit:</span>
                <span className="text-white font-medium">{repo?.profitPotentialScore ?? 0}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3 text-blue-400" />
                <span className="text-slate-400">Esforço:</span>
                <span className="text-white font-medium">{repo?.effortWeeks ?? 0}w</span>
              </div>
              <div className="flex items-center gap-1">
                <AlertTriangle className={`h-3 w-3 ${getRiskColor(repo?.riskLevel ?? '')}`} />
                <span className="text-slate-400">Risco:</span>
                <span className={`font-medium ${getRiskColor(repo?.riskLevel ?? '')}`}>
                  {repo?.riskLevel ?? 'N/A'}
                </span>
              </div>
            </div>

            {topActions?.length > 0 && (
              <div className="border-t border-slate-700 pt-2 mt-2">
                <div className="text-[10px] text-slate-500 mb-1">Top Ações:</div>
                <ul className="space-y-0.5">
                  {topActions?.slice?.(0, 2)?.map?.((action: any, idx: number) => (
                    <li key={idx} className="text-[10px] text-slate-400 line-clamp-1">
                      • {typeof action === 'string' ? action : action?.action ?? ''}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Card>

      {showModal && (
        <RepoDetailModal
          repo={repo}
          isOpen={showModal}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
