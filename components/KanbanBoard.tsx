import React from 'react';
import type { Task, TaskStatus } from '../types';
import { KANBAN_COLUMNS, PROJECTS } from '../constants';
import KanbanColumn from './KanbanColumn';

interface KanbanBoardProps {
  tasks: Task[];
  onTaskSelect: (task: Task) => void;
  onTaskStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  selectedProjectId: string | null;
  onClearFilter: () => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ tasks, onTaskSelect, onTaskStatusChange, selectedProjectId, onClearFilter }) => {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, taskId: string) => {
    e.dataTransfer.setData("taskId", taskId);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, newStatus: TaskStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");
    onTaskStatusChange(taskId, newStatus);
  };

  const projectName = PROJECTS.find(p => p.id === selectedProjectId)?.name;
  
  return (
    <div className="h-full flex flex-col">
       <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <h2 className="text-3xl font-bold text-white">Projects Board</h2>
        {projectName && (
          <div className="flex items-center gap-3 bg-black/30 py-2 px-3 rounded-lg border border-white/10">
            <p className="text-gray-300 text-sm">
              Filtering by: <span className="font-semibold text-cyan-400">{projectName}</span>
            </p>
            <button 
              onClick={onClearFilter} 
              className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Clear filter"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
      </div>
      <div className="flex-grow grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {KANBAN_COLUMNS.map(column => (
          <KanbanColumn
            key={column.id}
            status={column.id}
            title={column.title}
            tasks={tasks.filter(task => task.status === column.id)}
            onTaskSelect={onTaskSelect}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          />
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;