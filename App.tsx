import React, { useState } from 'react';
import { EngineerDashboard } from './components/dashboard/EngineerDashboard';
import { CivicDashboard } from './components/dashboard/CivicDashboard';
import { WaterDropIcon, UsersIcon, ToggleLeftIcon, ToggleRightIcon } from './components/icons/Icons';
import { Project } from './types';
import { PROJECTS } from './constants';

type View = 'engineer' | 'civic';

const App: React.FC = () => {
  const [view, setView] = useState<View>('engineer');
  const [projects, setProjects] = useState<Project[]>(PROJECTS);

  const handleUpdateProject = (updatedProject: Project) => {
    setProjects(prevProjects =>
      prevProjects.map(p => (p.id === updatedProject.id ? updatedProject : p))
    );
  };

  const Header: React.FC = () => (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <WaterDropIcon className="h-8 w-8 text-sesan-blue" />
            <h1 className="ml-3 text-2xl font-bold text-gray-800 tracking-tight">
              SESAN - Engenharia
            </h1>
          </div>
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-600 mr-3">
              {view === 'engineer' ? 'Visão do Engenheiro' : 'Painel Cívico'}
            </span>
            <button
              onClick={() => setView(view === 'engineer' ? 'civic' : 'engineer')}
              className="relative inline-flex items-center p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sesan-blue"
              aria-label="Toggle view"
            >
              {view === 'engineer' ? (
                <ToggleLeftIcon className="h-6 w-6 text-sesan-blue-dark" />
              ) : (
                <ToggleRightIcon className="h-6 w-6 text-sesan-green-dark" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      <main>
        {view === 'engineer' ? <EngineerDashboard projects={projects} onProjectUpdate={handleUpdateProject} /> : <CivicDashboard projects={projects} />}
      </main>
    </div>
  );
};

export default App;