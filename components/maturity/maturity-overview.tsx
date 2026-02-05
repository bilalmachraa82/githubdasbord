'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Repository } from '@/lib/types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Target } from 'lucide-react';

interface Props {
  repos: Repository[];
}

export default function MaturityOverview({ repos }: Props) {
  // Calculate average scores across all repos for each category
  const categoryAverages: { [key: string]: number[] } = {};

  repos?.forEach?.((repo) => {
    const breakdown = repo?.maturityBreakdown ?? {};
    Object.entries(breakdown)?.forEach?.(([category, score]) => {
      if (!categoryAverages[category]) {
        categoryAverages[category] = [];
      }
      categoryAverages[category].push(Number(score) ?? 0);
    });
  });

  const chartData = Object.entries(categoryAverages)?.map?.(([category, scores]) => ({
    category,
    average: (scores?.reduce?.((a, b) => a + b, 0) ?? 0) / (scores?.length ?? 1),
  })) ?? [];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload?.[0]) {
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg shadow-lg">
          <p className="text-white font-medium mb-1">{payload[0]?.payload?.category}</p>
          <p className="text-purple-400 text-sm">
            Média: {payload[0]?.value?.toFixed?.(1) ?? 0}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="bg-slate-900/50 border-slate-800 shadow-lg">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Target className="h-5 w-5 text-purple-400" />
          Médias por Categoria de Maturidade
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 60, left: 20 }}>
              <XAxis
                dataKey="category"
                angle={-45}
                textAnchor="end"
                height={100}
                stroke="#475569"
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                tickLine={false}
              />
              <YAxis
                stroke="#475569"
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                tickLine={false}
                label={{ value: 'Score Médio', angle: -90, position: 'insideLeft', style: { fill: '#94a3b8', fontSize: 11 } }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} verticalAlign="top" />
              <Bar dataKey="average" fill="#a855f7" name="Média" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
