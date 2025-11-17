
import React from 'react';
import type { Task } from '../types';

interface KanbanCardProps {
  task: Task;
  onSelect: () => void;
  onDragStart: (e: React.DragEvent<HTMLDivElement>) => void;
}

const KanbanCard: React.FC<KanbanCardProps> = ({ task, onSelect, onDragStart }) => {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onClick={onSelect}
      className="p-4 rounded-lg bg-gray-800/50 border border-white/10 cursor-pointer transition-all duration-300 ease-out hover:bg-gray-700/60 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-1"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <h4 className="font-semibold text-gray-100 mb-2">{task.title}</h4>
      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {task.assignedTo.map(user => (
            <img
              key={user.id}
              src={user.avatarUrl}
              alt={user.name}
              className="w-6 h-6 rounded-full border-2 border-gray-800/80 ring-1 ring-white/20"
              title={user.name}
            />
          ))}
        </div>
        {task.comments.length > 0 &&
          <div className="flex items-center text-xs text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
            {task.comments.length}
          </div>
        }
      </div>
    </div>
  );
};

export default KanbanCard;
