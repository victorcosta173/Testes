
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Project } from '../../types';

interface InvestmentChartProps {
  projects: Project[];
}

export const InvestmentChart: React.FC<InvestmentChartProps> = ({ projects }) => {
  const data = projects.reduce((acc, project) => {
    const existing = acc.find(item => item.name === project.location);
    if (existing) {
      existing.investimento += project.investment;
    } else {
      acc.push({ name: project.location, investimento: project.investment });
    }
    return acc;
  }, [] as { name: string; investimento: number }[]);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={data}
        margin={{ top: 5, right: 20, left: 40, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis 
            tickFormatter={(value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', notation: 'compact' }).format(value as number)}
        />
        <Tooltip
            formatter={(value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value as number)}
        />
        <Legend />
        <Bar dataKey="investimento" fill="#2563eb" name="Investimento (R$)" />
      </BarChart>
    </ResponsiveContainer>
  );
};
