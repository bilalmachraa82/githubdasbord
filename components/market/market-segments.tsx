'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ShoppingBag } from 'lucide-react';

interface Segment {
  name: string;
  count: number;
}

interface Props {
  segments: Segment[];
}

export default function MarketSegments({ segments }: Props) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload?.[0]) {
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg shadow-lg">
          <p className="text-white font-medium mb-1">{payload[0]?.payload?.name}</p>
          <p className="text-blue-400 text-sm">
            {payload[0]?.value ?? 0} repositórios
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
          <ShoppingBag className="h-5 w-5 text-blue-400" />
          Top Segmentos de Mercado PME PT
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={segments} margin={{ top: 20, right: 20, bottom: 100, left: 20 }}>
              <XAxis
                dataKey="name"
                angle={-45}
                textAnchor="end"
                height={120}
                stroke="#475569"
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                tickLine={false}
                interval={0}
              />
              <YAxis
                stroke="#475569"
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                tickLine={false}
                label={{ value: 'Nº Repos', angle: -90, position: 'insideLeft', style: { fill: '#94a3b8', fontSize: 11 } }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} verticalAlign="top" />
              <Bar dataKey="count" fill="#3b82f6" name="Repositórios" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
