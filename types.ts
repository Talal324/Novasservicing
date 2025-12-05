export interface ServicePackage {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

export interface ServiceCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  packages: ServicePackage[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface Project {
  id: string;
  name: string;
  service: string;
  status: 'In Progress' | 'Review' | 'Completed' | 'Pending';
  progress: number;
  dueDate: string;
  thumbnail?: string;
}

export interface Activity {
  id: string;
  projectId: string;
  action: string;
  date: string;
  type: 'upload' | 'comment' | 'milestone' | 'system';
}