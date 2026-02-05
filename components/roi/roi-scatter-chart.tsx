'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';
import { TrendingUp } from 'lucide-react';

interface DataPoint {
  name: string;
  effortWeeks: number;
  profitPotential: number;
  riskLevel: string;
  deploymentReadiness: number;
}

interface Props {
  data: DataPoint[];
}

export default function ROIScatterChart({ data }: Props) {
  const getRiskColor = (risk: string) => {
    const riskLower = risk?.toLowerCase?.() ?? '';
    if (riskLower === 'baixo' || riskLower === 'low') return '#22c55e'; // green
    if (riskLower === 'médio' || riskLower === 'medium') return '#eab308'; // yellow
    return '#ef4444'; // red
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload?.[0]) {
      const data = payload[0]?.payload;
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg shadow-lg">
          <p className="text-white font-medium mb-2">{data?.name}</p>
          <div className="space-y-1 text-xs">
            <p className="text-slate-300">Esforço: {data?.effortWeeks} semanas</p>
            <p className="text-slate-300">Profit Score: {data?.profitPotential}/100</p>
            <p className="text-slate-300">Deployment: {data?.deploymentReadiness}%</p>
            <p className="text-slate-300">Risco: {data?.riskLevel}</p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="bg-slate-900/50 border-slate-800 shadow-lg">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-purple-400" />
          Matriz ROI - Esforço vs Potencial de Lucro
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[500px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <XAxis
                type="number"
                dataKey="effortWeeks"
                name="Esforço"
                label={{ value: 'Esforço (semanas)', position: 'insideBottom', offset: -15, style: { fill: '#94a3b8', fontSize: 11 } }}
                stroke="#475569"
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                tickLine={false}
              />
              <YAxis
                type="number"
                dataKey="profitPotential"
                name="Profit"
                label={{ value: 'Potencial Lucro', angle: -90, position: 'insideLeft', style: { fill: '#94a3b8', fontSize: 11 } }}
                stroke="#475569"
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 11 }}
                verticalAlign="top"
                payload={[
                  { value: 'Baixo Risco', type: 'circle', color: '#22c55e' },
                  { value: 'Médio Risco', type: 'circle', color: '#eab308' },
                  { value: 'Alto Risco', type: 'circle', color: '#ef4444' },
                ]}
              />
              <Scatter data={data} fill="#8884d8">
                {data?.map?.((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getRiskColor(entry?.riskLevel ?? '')} />
                )) ?? []}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
