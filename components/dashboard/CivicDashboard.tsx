import React from 'react';
import { COMPANIES } from '../../constants';
import { Project, Company, ProjectStatus } from '../../types';
import { Card, CardHeader, CardTitle } from '../shared/Card';
import { InvestmentChart } from '../charts/InvestmentChart';
import { ProjectsStatusChart } from '../charts/ProjectsStatusChart';
import { CheckCircleIcon, HardHatIcon, DollarSignIcon, AwardIcon, MapPinIcon, UsersIcon } from '../icons/Icons';
import { ProgressBar } from '../shared/ProgressBar';

interface CivicDashboardProps {
    projects: Project[];
}

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; }> = ({ title, value, icon }) => (
    <Card className="flex items-center">
        <div className="p-3 rounded-full bg-sesan-blue/10 text-sesan-blue mr-4">
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
    </Card>
);

const ProjectListItem: React.FC<{project: Project; company: Company | undefined}> = ({project, company}) => {
     const statusColors = {
        [ProjectStatus.Completed]: "bg-sesan-green",
        [ProjectStatus.InProgress]: "bg-sesan-blue",
        [ProjectStatus.Planned]: "bg-sesan-gold",
        [ProjectStatus.OnHold]: "bg-gray-400",
    };
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
                <div>
                     <p className="text-sm font-semibold text-gray-800">{project.name}</p>
                     <div className="flex items-center text-xs text-gray-500 mt-1">
                        <MapPinIcon className="w-3 h-3 mr-1.5"/>
                        {project.location}
                    </div>
                </div>
                <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-2 ${statusColors[project.status]}`}></div>
                    <span className="text-xs font-medium text-gray-600">{project.status}</span>
                </div>
            </div>
            <div className="mt-3">
                <ProgressBar value={project.completion} size="sm" color={project.status === ProjectStatus.Completed ? 'green' : 'blue'} />
            </div>
        </div>
    );
};

export const CivicDashboard: React.FC<CivicDashboardProps> = ({ projects }) => {
    const totalInvestment = projects.reduce((sum, p) => sum + p.investment, 0);
    const completedProjects = projects.filter(p => p.status === ProjectStatus.Completed).length;
    const inProgressProjects = projects.filter(p => p.status === ProjectStatus.InProgress).length;

    return (
        <div className="bg-slate-50">
            <div className="container mx-auto p-4 sm:p-6 lg:p-8">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">O Progresso do Saneamento na Sua Cidade</h1>
                    <p className="mt-2 max-w-2xl mx-auto text-lg text-gray-600">Acompanhe de perto como o trabalho de saneamento está transformando bairros e construindo um futuro mais saudável para todos.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard 
                        title="Investimento Total" 
                        value={new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', notation: 'compact' }).format(totalInvestment)}
                        icon={<DollarSignIcon className="w-6 h-6" />}
                    />
                    <StatCard 
                        title="Obras Concluídas" 
                        value={completedProjects.toString()}
                        icon={<CheckCircleIcon className="w-6 h-6" />}
                    />
                    <StatCard 
                        title="Obras em Andamento" 
                        value={inProgressProjects.toString()}
                        icon={<HardHatIcon className="w-6 h-6" />}
                    />
                     <StatCard 
                        title="Empresas Parceiras" 
                        value={COMPANIES.length.toString()}
                        icon={<UsersIcon className="w-6 h-6" />}
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
                    <div className="lg:col-span-3">
                        <Card>
                             <CardHeader>
                                <CardTitle>Investimento por Região</CardTitle>
                            </CardHeader>
                            <InvestmentChart projects={projects} />
                        </Card>
                    </div>
                     <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Status dos Projetos</CardTitle>
                            </CardHeader>
                            <ProjectsStatusChart projects={projects} />
                        </Card>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Projetos em Destaque</CardTitle>
                            </CardHeader>
                             <div className="space-y-4">
                                {projects.slice(0, 4).map(p => (
                                    <ProjectListItem key={p.id} project={p} company={COMPANIES.find(c => c.id === p.companyId)} />
                                ))}
                            </div>
                        </Card>
                    </div>
                    <div>
                        <Card>
                            <CardHeader>
                                <CardTitle>Principais Empresas Parceiras</CardTitle>
                            </CardHeader>
                            <ul className="space-y-4">
                                {COMPANIES.slice(0,3).map(company => (
                                    <li key={company.id} className="flex items-center bg-slate-50 p-3 rounded-lg">
                                        <img src={company.logo} alt={company.name} className="w-10 h-10 rounded-full object-cover" />
                                        <div className="ml-4 flex-grow">
                                            <p className="font-semibold text-gray-800">{company.name}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </div>
                </div>

            </div>
        </div>
    );
};