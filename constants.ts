
import type { User, Project, Task, Activity, TaskStatus, PricingPlan } from './types';

export const USERS: User[] = [
  { id: 'u1', name: 'Alex Reid', avatarUrl: 'https://i.pravatar.cc/150?u=u1' },
  { id: 'u2', name: 'Jordan Lee', avatarUrl: 'https://i.pravatar.cc/150?u=u2' },
  { id: 'u3', name: 'Casey Evans', avatarUrl: 'https://i.pravatar.cc/150?u=u3' },
  { id: 'u4', name: 'Morgan Taylor', avatarUrl: 'https://i.pravatar.cc/150?u=u4' },
];

export const PROJECTS: Project[] = [
  { id: 'p1', name: 'Project Nebula', status: 'on-track', progress: 75 },
  { id: 'p2', name: 'Quantum Leap Initiative', status: 'at-risk', progress: 40 },
  { id: 'p3', name: 'Orion UX Overhaul', status: 'on-track', progress: 90 },
  { id: 'p4', name: 'Titan Engineering Core', status: 'off-track', progress: 20 },
];

export const TASKS: Task[] = [
  { id: 't1', projectId: 'p1', title: 'Design user authentication flow', description: 'Create detailed wireframes and mockups for the entire user sign-up and login process.', status: 'review', assignedTo: [USERS[0]], comments: [{ id: 'c1', user: USERS[1], text: 'Looks great! Maybe we can simplify the password recovery screen?', timestamp: '2h ago' }] },
  { id: 't2', projectId: 'p1', title: 'Develop API endpoints for user profiles', description: 'Build RESTful API endpoints for creating, reading, updating, and deleting user profile data.', status: 'in-progress', assignedTo: [USERS[1], USERS[2]], comments: [] },
  { id: 't3', projectId: 'p2', title: 'Research quantum computing libraries', description: 'Investigate and compare leading quantum computing SDKs like Qiskit, Cirq, and Pennylane.', status: 'in-progress', assignedTo: [USERS[3]], comments: [] },
  { id: 't4', projectId: 'p3', title: 'Conduct user interviews for feedback', description: 'Schedule and conduct interviews with 5-10 target users to gather feedback on the current UX.', status: 'done', assignedTo: [USERS[0]], comments: [] },
  { id: 't5', projectId: 'p1', title: 'Set up CI/CD pipeline', description: 'Configure GitHub Actions to automate testing and deployment to the staging environment.', status: 'todo', assignedTo: [USERS[2]], comments: [] },
  { id: 't6', projectId: 'p2', title: 'Initial prototype of quantum algorithm', description: 'Code a proof-of-concept for the core algorithm on a simulated quantum computer.', status: 'todo', assignedTo: [USERS[3]], comments: [] },
  { id: 't7', projectId: 'p4', title: 'Refactor legacy database module', description: 'The current database module is slow and needs a complete overhaul to improve performance.', status: 'backlog', assignedTo: [], comments: [] },
  { id: 't8', projectId: 'p3', title: 'Create new component library', description: 'Build a reusable component library in React based on the new design system.', status: 'in-progress', assignedTo: [USERS[1]], comments: [] },
];

export const ACTIVITIES: Activity[] = [
  { id: 'a1', user: USERS[0], action: 'completed', target: 'Conduct user interviews', timestamp: '3h ago' },
  { id: 'a2', user: USERS[1], action: 'commented on', target: 'Design user authentication flow', timestamp: '2h ago' },
  { id: 'a3', user: USERS[2], action: 'moved', target: 'Develop API endpoints to In Progress', timestamp: '1h ago' },
  { id: 'a4', user: USERS[3], action: 'added a new task to', target: 'Quantum Leap Initiative', timestamp: '45m ago' },
];

export const KANBAN_COLUMNS: { id: TaskStatus; title: string }[] = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'review', title: 'Review' },
  { id: 'done', title: 'Done' },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan1',
    name: 'Starter',
    price: 99.99,
    features: [
      'Up to 10 projects',
      'Basic analytics',
      '5 GB storage',
      'Email support'
    ],
  },
  {
    id: 'plan2',
    name: 'Pro',
    price: 199.99,
    features: [
      'Unlimited projects',
      'Advanced analytics',
      '50 GB storage',
      'Priority email support',
      'Guest access'
    ],
    isPopular: true,
  },
  {
    id: 'plan3',
    name: 'Business',
    price: 299.99,
    features: [
      'All Pro features',
      'Team management tools',
      '100 GB storage',
      'Dedicated support line',
      'Custom branding'
    ],
  },
  {
    id: 'plan4',
    name: 'Enterprise',
    price: 399.99,
    features: [
      'All Business features',
      'On-premise deployment',
      'Unlimited storage',
      '24/7 dedicated support',
      'API access & integrations'
    ],
  },
];
