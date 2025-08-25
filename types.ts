
import React from 'react';

export enum ProjectStatus {
  Completed = 'Concluído',
  InProgress = 'Em Andamento',
  Planned = 'Planejado',
  OnHold = 'Em Espera',
}

export interface Engineer {
  id: number;
  name: string;
  avatar: string;
}

export interface Company {
  id: number;
  name: string;
  logo: string;
}

export interface Task {
  id: string;
  name: string;
  completed: boolean;
}

export interface Project {
  id: number;
  name: string;
  location: string;
  status: ProjectStatus;
  budget: number;
  investment: number;
  completion: number;
  companyId: number;
  engineerId: number;
  tasks: Task[];
}

export interface ForumPost {
    id: number;
    author: Engineer;
    title: string;
    content: string;
    timestamp: string;
    replies: number;
}