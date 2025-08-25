import React, { useState } from 'react';
import { Card, CardHeader, CardTitle } from '../shared/Card';
import { ProgressBar } from '../shared/ProgressBar';
import { LOGGED_IN_ENGINEER, ENGINEERS, FORUM_POSTS, COMPANIES } from '../../constants';
import { Project, ProjectStatus, Engineer, ForumPost, Company } from '../../types';
import { ProjectModal } from './ProjectModal';

interface EngineerDashboardProps {
  projects: Project[];
  onProjectUpdate: (project: Project) => void;
}

const EngineerProfileCard: React.FC<{ engineer: Engineer }> = ({ engineer }) => {
  return (
    <Card>
        <div className="flex items-center">
            <img src={engineer.avatar} alt={engineer.name} className="w-16 h-16 rounded-full ring-4 ring-sesan-blue-light" />
            <div className="ml-4">
                <h2 className="text-xl font-bold text-gray-900">{engineer.name}</h2>
                <p className="text-gray-600">Engenheiro(a) Responsável</p>
            </div>
        </div>
    </Card>
  );
};

const ProjectCard: React.FC<{ project: Project; company?: Company; onDetailsClick: () => void }> = ({ project, company, onDetailsClick }) => {
    const statusColors = {
        [ProjectStatus.Completed]: "text-sesan-green-dark bg-sesan-green-light/20",
        [ProjectStatus.InProgress]: "text-sesan-blue-dark bg-sesan-blue-light/20",
        [ProjectStatus.Planned]: "text-sesan-gold bg-sesan-gold/20",
        [ProjectStatus.OnHold]: "text-gray-500 bg-gray-200",
    }
    return (
        <Card className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <div className="flex-grow">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-sm text-gray-500">{project.location}</p>
                        <h4 className="text-md font-bold text-gray-900">{project.name}</h4>
                        {company && <p className="text-xs text-gray-600 mt-1">Empresa: {company.name}</p>}
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors[project.status]}`}>{project.status}</span>
                </div>
                <div className="mt-4">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-600">Progresso</span>
                        <span className="text-sm font-bold text-sesan-blue">{project.completion}%</span>
                    </div>
                    <ProgressBar value={project.completion} />
                </div>
                <div className="mt-4 border-t pt-4">
                    <h5 className="text-sm font-semibold text-gray-700 mb-2">Próximas Ações</h5>
                    <ul className="space-y-2">
                        {project.tasks.filter(t => !t.completed).slice(0, 2).map(task => (
                            <li key={task.id} className="flex items-center">
                                <div className="w-4 h-4 rounded-full border-2 border-sesan-blue mr-3 flex-shrink-0"></div>
                                <span className="text-sm text-gray-800 truncate">{task.name}</span>
                            </li>
                        ))}
                         {project.tasks.filter(t => !t.completed).length === 0 && (
                            <li className="text-sm text-gray-500">Nenhuma ação pendente.</li>
                        )}
                    </ul>
                </div>
            </div>
            <div className="mt-4 flex justify-end">
                <button onClick={onDetailsClick} className="bg-sesan-blue text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-sesan-blue-dark transition-colors">Detalhes</button>
            </div>
        </Card>
    );
};

const ForumCard: React.FC = () => (
    <Card>
        <CardHeader>
            <CardTitle>Comunidade de Pares</CardTitle>
            <button className="text-sm text-sesan-blue font-semibold hover:underline">Ver Todos</button>
        </CardHeader>
        <div className="space-y-4">
            {FORUM_POSTS.slice(0, 3).map(post => (
                <div key={post.id} className="p-3 rounded-lg bg-slate-50 hover:bg-slate-100 cursor-pointer">
                    <p className="font-semibold text-gray-800 truncate">{post.title}</p>
                    <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                        <span>por {post.author.name}</span>
                        <span>{post.replies} respostas</span>
                    </div>
                </div>
            ))}
        </div>
    </Card>
);


export const EngineerDashboard: React.FC<EngineerDashboardProps> = ({ projects, onProjectUpdate }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const myProjects = projects.filter(p => p.engineerId === LOGGED_IN_ENGINEER.id);

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const handleUpdateAndClose = (updatedProject: Project) => {
    onProjectUpdate(updatedProject);
    // The project data in the modal will update via props, so we just need to update the selected project state
    setSelectedProject(updatedProject);
  }

  return (
    <>
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Bem-vindo(a), {LOGGED_IN_ENGINEER.name}!</h1>
          <p className="mt-1 text-lg text-gray-600">Plataforma para gestão e acompanhamento de obras.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Meus Projetos</h2>
                {myProjects.map(project => (
                    <ProjectCard 
                        key={project.id} 
                        project={project} 
                        company={COMPANIES.find(c => c.id === project.companyId)} 
                        onDetailsClick={() => handleSelectProject(project)}
                    />
                ))}
                 {myProjects.length === 0 && (
                  <Card><p className="text-gray-500">Nenhum projeto atribuído no momento.</p></Card>
                )}
            </div>
            <div className="space-y-6">
               <EngineerProfileCard engineer={LOGGED_IN_ENGINEER} />
               <ForumCard />
            </div>
        </div>
      </div>
      {isModalOpen && selectedProject && (
        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onUpdate={handleUpdateAndClose}
          companies={COMPANIES}
          engineers={ENGINEERS}
        />
      )}
    </>
  );
};