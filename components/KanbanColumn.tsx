
import React from 'react';
import type { Task, TaskStatus } from '../types';
import KanbanCard from './KanbanCard';

interface KanbanColumnProps {
  status: TaskStatus;
  title: string;
  tasks: Task[];
  onTaskSelect: (task: Task) => void;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, taskId: string) => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>, status: TaskStatus) => void;
}

const statusColors: { [key in TaskStatus]: string } = {
  backlog: 'border-gray-500',
  todo: 'border-blue-500',
  'in-progress': 'border-purple-500',
  review: 'border-yellow-500',
  done: 'border-green-500',
};

const KanbanColumn: React.FC<KanbanColumnProps> = ({ status, title, tasks, onTaskSelect, onDragStart, onDragOver, onDrop }) => {
  return (
    <div
      className="bg-black/20 backdrop-blur-sm rounded-xl p-4 flex flex-col h-full border-t-4"
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, status)}
      style={{ borderTopColor: statusColors[status].replace('border-','').replace('-500','') }}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-white">{title}</h3>
        <span className="text-sm font-semibold bg-gray-700/50 text-gray-300 rounded-full px-2 py-0.5">
          {tasks.length}
        </span>
      </div>
      <div className="space-y-4 overflow-y-auto pr-2 flex-grow">
        {tasks.map(task => (
          <KanbanCard
            key={task.id}
            task={task}
            onSelect={() => onTaskSelect(task)}
            onDragStart={(e) => onDragStart(e, task.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default KanbanColumn;
