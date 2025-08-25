
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Project, ProjectStatus } from '../../types';

interface ProjectsStatusChartProps {
  projects: Project[];
}

const COLORS = {
  [ProjectStatus.Completed]: '#16a34a',
  [ProjectStatus.InProgress]: '#2563eb',
  [ProjectStatus.Planned]: '#f59e0b',
  [ProjectStatus.OnHold]: '#64748b',
};

export const ProjectsStatusChart: React.FC<ProjectsStatusChartProps> = ({ projects }) => {
  const data = Object.values(ProjectStatus).map(status => ({
    name: status,
    value: projects.filter(p => p.status === status).length,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          nameKey="name"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[entry.name as ProjectStatus]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};
