import React from 'react';
import type { Task } from '../types';
import { PROJECTS, ACTIVITIES, TASKS, USERS } from '../constants';
import ProjectSphere from './ProjectSphere';

interface DashboardProps {
  onTaskSelect: (task: Task) => void;
  onProjectSelect: (projectId: string) => void;
}

const ActivityFeed: React.FC = () => (
  <div className="p-6 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 h-full">
    <h3 className="text-xl font-bold text-gray-100 mb-4">Activity Feed</h3>
    <ul className="space-y-4">
      {ACTIVITIES.map(activity => (
        <li key={activity.id} className="flex items-center">
          <img src={activity.user.avatarUrl} alt={activity.user.name} className="w-8 h-8 rounded-full mr-3" />
          <div className="text-sm">
            <p className="text-gray-300">
              <span className="font-semibold text-white">{activity.user.name}</span> {activity.action} <span className="font-semibold text-cyan-400">{activity.target}</span>
            </p>
            <p className="text-gray-500">{activity.timestamp}</p>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

const MyTasks: React.FC<{ onTaskSelect: (task: Task) => void }> = ({ onTaskSelect }) => {
  const myTasks = TASKS.filter(task => task.assignedTo.some(u => u.id === USERS[0].id)); // Mocking as current user
  return (
    <div className="p-6 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 h-full">
      <h3 className="text-xl font-bold text-gray-100 mb-4">My Tasks</h3>
      <ul className="space-y-3">
        {myTasks.slice(0, 5).map(task => (
          <li
            key={task.id}
            onClick={() => onTaskSelect(task)}
            className="p-3 bg-white/5 rounded-lg hover:bg-white/10 cursor-pointer transition-colors duration-200"
          >
            <p className="font-medium text-gray-200 truncate">{task.title}</p>
            <p className="text-xs text-gray-400">{PROJECTS.find(p => p.id === task.projectId)?.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Dashboard: React.FC<DashboardProps> = ({ onTaskSelect, onProjectSelect }) => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Dashboard</h2>
        <p className="text-gray-400">Welcome back, {USERS[0].name}. Here's your project overview.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {PROJECTS.map(project => (
          <div key={project.id} onClick={() => onProjectSelect(project.id)} className="cursor-pointer">
            <ProjectSphere project={project} />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ActivityFeed />
        </div>
        <div>
          <MyTasks onTaskSelect={onTaskSelect} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;