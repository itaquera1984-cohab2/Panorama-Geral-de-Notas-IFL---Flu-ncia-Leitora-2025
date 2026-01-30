import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { SchoolData, EvolutionStatus } from '../types';

const COLORS = {
  [EvolutionStatus.EXCELLENCE]: '#10B981', // Emerald 500
  [EvolutionStatus.SOLID]: '#3B82F6', // Blue 500
  [EvolutionStatus.STABLE]: '#F59E0B', // Amber 500 - Usado agora para < 25%
  [EvolutionStatus.CRITICAL]: '#EF4444', // Red 500
};

interface ChartsProps {
  data: SchoolData[];
}

export const DashboardCharts: React.FC<ChartsProps> = ({ data }) => {
  // 1. Top 5 vs Bottom 5 Gain
  const sortedByGain = [...data].sort((a, b) => b.gainPercent - a.gainPercent);
  const top5 = sortedByGain.slice(0, 5);
  const bottom5 = sortedByGain.slice(-5);
  const performanceData = [...top5, ...bottom5];

  // 2. Status Distribution
  const statusCounts = data.reduce((acc, curr) => {
    acc[curr.status] = (acc[curr.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.keys(statusCounts).map(status => ({
    name: status,
    value: statusCounts[status],
  }));

  // 3. Flow Diagnosis: Schools with Dip in Sim 2
  const dipSchools = data
    .filter(s => s.sim2 < s.sim1)
    .sort((a, b) => (a.sim2 - a.sim1) - (b.sim2 - b.sim1)) // Sort by biggest drop
    .slice(0, 5) // Show top 5 biggest drops
    .map(s => ({
      name: s.name,
      Sim1: s.sim1,
      Sim2: s.sim2,
      Diff: (s.sim2 - s.sim1).toFixed(2)
    }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* Chart 1: Efficiency Extremes */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 col-span-1 lg:col-span-2">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Extremos de Eficiência (Top 5 vs Bottom 5)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={performanceData} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={true} />
              <XAxis type="number" unit="%" />
              <YAxis dataKey="name" type="category" width={140} tick={{fontSize: 11}} />
              <Tooltip 
                formatter={(value: number) => [`${value.toFixed(2)}%`, 'Ganho']}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
              />
              <Bar dataKey="gainPercent" name="Ganho %">
                {performanceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.gainPercent >= 0 ? '#10B981' : '#EF4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Status Distribution */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Distribuição de Status</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[entry.name as EvolutionStatus] || '#8884d8'} />
                ))}
              </Pie>
              <Tooltip />
              <Legend layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{fontSize: '11px'}} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

       {/* Chart 3: Flow Diagnosis (The Dip) */}
       <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 col-span-1 lg:col-span-3">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Diagnóstico de Fluxo: Perda de Ritmo (2º Simulado &lt; 1º Simulado)</h3>
        <p className="text-sm text-gray-500 mb-4">Escolas que apresentaram queda de rendimento no meio do processo.</p>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dipSchools}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{fontSize: 12}} />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="Sim1" fill="#3B82F6" name="1º Simulado" />
              <Bar dataKey="Sim2" fill="#EF4444" name="2º Simulado" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};