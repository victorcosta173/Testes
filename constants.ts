
import { Engineer, Company, Project, ProjectStatus, ForumPost } from './types';

export const ENGINEERS: Engineer[] = [
  { id: 1, name: 'Ana Silva', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: 2, name: 'Carlos Oliveira', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: 3, name: 'Beatriz Costa', avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: 4, name: 'Rafaela Martins', avatar: 'https://i.pravatar.cc/150?u=4' },
  { id: 5, name: 'Lucas Pereira', avatar: 'https://i.pravatar.cc/150?u=5' },
];

export const COMPANIES: Company[] = [
  { id: 1, name: 'Sanea Engenharia', logo: 'https://via.placeholder.com/150/2563eb/ffffff?text=S' },
  { id: 2, name: 'Aqua Construtora', logo: 'https://via.placeholder.com/150/16a34a/ffffff?text=A' },
  { id: 3, name: 'InfraUrbana Soluções', logo: 'https://via.placeholder.com/150/f59e0b/ffffff?text=I' },
  { id: 4, name: 'Hidro Obras', logo: 'https://via.placeholder.com/150/64748b/ffffff?text=H' },
];

export const PROJECTS: Project[] = [
  { id: 1, name: 'Rede de Esgoto Bairro Sol Nascente', location: 'Bairro Sol Nascente', status: ProjectStatus.Completed, budget: 1200000, investment: 1150000, completion: 100, companyId: 1, engineerId: 2, tasks: [{id: 't1', name: 'Vistoria Final', completed: true}, {id: 't2', name: 'Relatório de Conclusão', completed: true}] },
  { id: 2, name: 'Ampliação da ETE Central', location: 'Centro', status: ProjectStatus.InProgress, budget: 2500000, investment: 980000, completion: 45, companyId: 2, engineerId: 1, tasks: [{id: 't3', name: 'Aprovação de Medição #3', completed: false}, {id: 't4', name: 'Vistoria de Qualidade da Etapa 2', completed: true}] },
  { id: 3, name: 'Saneamento Integrado Vila Esperança', location: 'Vila Esperança', status: ProjectStatus.InProgress, budget: 1800000, investment: 1200000, completion: 70, companyId: 1, engineerId: 4, tasks: [{id: 't5', name: 'Verificar fundação da estação elevatória', completed: false}] },
  { id: 4, name: 'Drenagem e Esgoto Jd. das Flores', location: 'Jardim das Flores', status: ProjectStatus.Planned, budget: 950000, investment: 0, completion: 0, companyId: 3, engineerId: 3, tasks: [{id: 't6', name: 'Reunião de Início', completed: false}] },
  { id: 5, name: 'Coletor Tronco Rio Verde', location: 'Marginal Rio Verde', status: ProjectStatus.OnHold, budget: 3200000, investment: 300000, completion: 10, companyId: 4, engineerId: 5, tasks: [{id: 't7', name: 'Aguardando licença ambiental', completed: false}] },
  { id: 6, name: 'Conexões Domiciliares Setor Oeste', location: 'Setor Oeste', status: ProjectStatus.Completed, budget: 750000, investment: 745000, completion: 100, companyId: 2, engineerId: 1, tasks: [{id: 't8', name: 'Relatório Final', completed: true}] },
];

export const LOGGED_IN_ENGINEER = ENGINEERS[0]; // Ana Silva

export const FORUM_POSTS: ForumPost[] = [
    {
        id: 1,
        author: ENGINEERS[1],
        title: "Desafio com solo rochoso na obra do Coletor Tronco, alguma sugestão?",
        content: "Estamos enfrentando um trecho com muita rocha não prevista no estudo inicial. A perfuratriz está com baixo rendimento. Alguém já passou por isso e tem alguma dica de equipamento ou técnica?",
        timestamp: "2 horas atrás",
        replies: 3
    },
    {
        id: 2,
        author: ENGINEERS[3],
        title: "Melhores práticas para relatórios fotográficos em vistorias",
        content: "Queria compartilhar um modelo de relatório fotográfico que criei para agilizar as aprovações. Ele inclui anotações direto na foto e um checklist. O que acham?",
        timestamp: "1 dia atrás",
        replies: 8
    },
    {
        id: 3,
        author: ENGINEERS[0],
        title: "Dúvida sobre nova norma ABNT para testes de estanqueidade",
        content: "A nova norma NBR XYZ-2024 mudou alguns parâmetros para o teste de estanqueidade em redes de PEAD. Alguém já aplicou em campo? Qual a principal diferença prática?",
        timestamp: "3 dias atrás",
        replies: 5
    }
];