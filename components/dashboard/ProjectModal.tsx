import React, { useState, useEffect } from 'react';
import { Project, Company, Engineer, ProjectStatus, Task } from '../../types';
import { ProgressBar } from '../shared/ProgressBar';
import { XIcon, EditIcon, SaveIcon, PlusIcon, TrashIcon } from '../icons/Icons';

interface ProjectModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (project: Project) => void;
  companies: Company[];
  engineers: Engineer[];
}

const statusOptions = Object.values(ProjectStatus);

const formatCurrency = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

const InputField: React.FC<{ label: string; name: string; value: string | number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string; }> = ({ label, name, value, onChange, type = 'text' }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
        <input
            type={type}
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-sesan-blue focus:border-sesan-blue sm:text-sm"
        />
    </div>
);

const SelectField: React.FC<{ label: string; name: string; value: string | number; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; options: {value: string|number, label: string}[] }> = ({ label, name, value, onChange, options }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
        <select
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-sesan-blue focus:border-sesan-blue sm:text-sm rounded-md"
        >
            {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
    </div>
);


export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose, onUpdate, companies, engineers }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Project>(project);
  const [newTaskName, setNewTaskName] = useState("");

  useEffect(() => {
    setFormData(project);
  }, [project]);

  if (!isOpen) return null;
  
  const company = companies.find(c => c.id === formData.companyId);
  const engineer = engineers.find(e => e.id === formData.engineerId);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: (e.target.type === 'number' || name === 'engineerId' || name === 'companyId') ? Number(value) : value }));
  };

  const handleTaskToggle = (taskId: string) => {
    setFormData(prev => ({
        ...prev,
        tasks: prev.tasks.map(task => task.id === taskId ? {...task, completed: !task.completed} : task)
    }));
  };
  
  const handleAddTask = () => {
    if (newTaskName.trim() === "") return;
    const newTask: Task = {
        id: `task_${new Date().getTime()}`,
        name: newTaskName,
        completed: false
    };
    setFormData(prev => ({ ...prev, tasks: [...prev.tasks, newTask]}));
    setNewTaskName("");
  };

  const handleDeleteTask = (taskId: string) => {
      setFormData(prev => ({...prev, tasks: prev.tasks.filter(task => task.id !== taskId)}));
  };

  const handleSave = () => {
    onUpdate(formData);
    setIsEditing(false);
  };
  
  const handleCancel = () => {
    setFormData(project);
    setIsEditing(false);
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-slate-50 rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b sticky top-0 bg-slate-50 z-10">
          <h2 className="text-xl font-bold text-gray-800">{isEditing ? 'Editando Projeto' : 'Detalhes do Projeto'}</h2>
          <div className="flex items-center space-x-2">
            {!isEditing ? (
                 <button onClick={() => setIsEditing(true)} className="p-2 rounded-full text-gray-600 hover:bg-gray-200 hover:text-sesan-blue"><EditIcon className="w-5 h-5"/></button>
            ) : (
                <>
                    <button onClick={handleCancel} className="text-sm font-semibold text-gray-700 px-3 py-1 rounded-md hover:bg-gray-200">Cancelar</button>
                    <button onClick={handleSave} className="flex items-center bg-sesan-green text-white px-3 py-1 rounded-lg text-sm font-semibold hover:bg-sesan-green-dark transition-colors"><SaveIcon className="w-4 h-4 mr-1.5"/> Salvar</button>
                </>
            )}
            <button onClick={onClose} className="p-2 rounded-full text-gray-600 hover:bg-gray-200"><XIcon className="w-5 h-5"/></button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
            {isEditing ? (
                <div className="space-y-4">
                    <InputField label="Nome do Projeto" name="name" value={formData.name} onChange={handleChange} />
                    <InputField label="Localização" name="location" value={formData.location} onChange={handleChange} />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <SelectField label="Status" name="status" value={formData.status} onChange={handleChange} options={statusOptions.map(s => ({value: s, label: s}))} />
                       <SelectField label="Empresa Responsável" name="companyId" value={formData.companyId} onChange={handleChange} options={companies.map(c => ({value: c.id, label: c.name}))} />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <SelectField label="Engenheiro(a) Responsável" name="engineerId" value={formData.engineerId} onChange={handleChange} options={engineers.map(e => ({value: e.id, label: e.name}))} />
                        <InputField label="Orçamento (R$)" name="budget" value={formData.budget} onChange={handleChange} type="number" />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField label="Investimento Realizado (R$)" name="investment" value={formData.investment} onChange={handleChange} type="number" />
                         <div>
                            <label htmlFor="completion" className="block text-sm font-medium text-gray-700">Progresso (%)</label>
                            <div className="flex items-center space-x-3">
                                <input id="completion" name="completion" type="range" min="0" max="100" value={formData.completion} onChange={handleChange} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-sesan-blue" />
                                <span className="font-semibold text-sesan-blue w-10 text-center">{formData.completion}%</span>
                            </div>
                        </div>
                    </div>
                    {/* Task Management */}
                    <div>
                        <h4 className="text-md font-semibold text-gray-800 mb-2">Lista de Ações</h4>
                        <div className="space-y-2">
                            {formData.tasks.map(task => (
                                <div key={task.id} className="flex items-center bg-white p-2 rounded-md border">
                                    <input type="checkbox" checked={task.completed} onChange={() => handleTaskToggle(task.id)} className="h-4 w-4 rounded border-gray-300 text-sesan-blue focus:ring-sesan-blue"/>
                                    <span className={`ml-3 flex-grow text-sm ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>{task.name}</span>
                                    <button onClick={() => handleDeleteTask(task.id)} className="p-1 text-gray-400 hover:text-red-500"><TrashIcon className="w-4 h-4"/></button>
                                </div>
                            ))}
                        </div>
                        <div className="mt-3 flex space-x-2">
                             <input type="text" value={newTaskName} onChange={(e) => setNewTaskName(e.target.value)} placeholder="Nome da nova ação" className="flex-grow mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-sesan-blue focus:border-sesan-blue sm:text-sm" />
                             <button onClick={handleAddTask} className="flex items-center bg-sesan-blue text-white px-3 py-1 rounded-lg text-sm font-semibold hover:bg-sesan-blue-dark"><PlusIcon className="w-4 h-4 mr-1.5"/> Adicionar</button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="space-y-6">
                    <div>
                        <p className="text-sm text-gray-500">{formData.location}</p>
                        <h3 className="text-2xl font-bold text-gray-900">{formData.name}</h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div><p className="text-sm text-gray-500">Status</p><p className="font-semibold text-gray-800">{formData.status}</p></div>
                        <div><p className="text-sm text-gray-500">Empresa</p><p className="font-semibold text-gray-800">{company?.name || 'N/A'}</p></div>
                        <div><p className="text-sm text-gray-500">Engenheiro(a)</p><p className="font-semibold text-gray-800">{engineer?.name || 'N/A'}</p></div>
                        <div><p className="text-sm text-gray-500">Progresso</p><p className="font-semibold text-sesan-blue">{formData.completion}%</p></div>
                    </div>
                    <div>
                        <ProgressBar value={formData.completion} size="md"/>
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-lg border">
                            <h4 className="font-semibold text-gray-800 mb-2">Financeiro</h4>
                            <div className="flex justify-between text-sm"><span className="text-gray-600">Orçamento:</span><span className="font-mono">{formatCurrency(formData.budget)}</span></div>
                            <div className="flex justify-between text-sm"><span className="text-gray-600">Investido:</span><span className="font-mono">{formatCurrency(formData.investment)}</span></div>
                        </div>
                        <div className="bg-white p-4 rounded-lg border">
                            <h4 className="font-semibold text-gray-800 mb-2">Lista de Ações</h4>
                            <ul className="space-y-1">
                                {formData.tasks.map(task => (
                                    <li key={task.id} className={`flex items-center text-sm ${task.completed ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
                                       <div className={`w-2 h-2 rounded-full mr-2 ${task.completed ? 'bg-sesan-green' : 'bg-sesan-blue'}`}></div>
                                       {task.name}
                                    </li>
                                ))}
                                {formData.tasks.length === 0 && <li className="text-sm text-gray-500">Nenhuma ação cadastrada.</li>}
                            </ul>
                        </div>
                     </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};
