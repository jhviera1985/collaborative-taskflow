
export type User = {
  id: string;
  name: string;
  avatarUrl: string;
};

export type TaskStatus = 'backlog' | 'todo' | 'in-progress' | 'review' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  assignedTo: User[];
  projectId: string;
  comments: Comment[];
};

export type ProjectStatus = 'on-track' | 'at-risk' | 'off-track';

export interface Project {
  id: string;
  name: string;
  status: ProjectStatus;
  progress: number;
};

export interface Activity {
  id: string;
  user: User;
  action: string;
  target: string;
  timestamp: string;
};

export interface Comment {
  id: string;
  user: User;
  text: string;
  timestamp: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  isPopular?: boolean;
}
