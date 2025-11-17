
import React, { useState, useCallback } from 'react';
import type { Task, TaskStatus, Comment } from './types';
import { TASKS, USERS } from './constants';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import KanbanBoard from './components/KanbanBoard';
import TaskDetailPanel from './components/TaskDetailPanel';
import UpgradePage from './components/UpgradePage';

type View = 'dashboard' | 'kanban' | 'upgrade';

const App: React.FC = () => {
  const [view, setView] = useState<View>('dashboard');
  const [tasks, setTasks] = useState<Task[]>(TASKS);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handleTaskSelect = (task: Task) => {
    setSelectedTask(task);
  };

  const handleClosePanel = () => {
    setSelectedTask(null);
  };

  const handleProjectSelect = (projectId: string) => {
    setSelectedProjectId(projectId);
    setView('kanban');
  };

  const handleSetView = (newView: View) => {
    if (newView === 'dashboard') {
      setSelectedProjectId(null);
    }
    setView(newView);
  };

  const handleTaskStatusChange = useCallback((taskId: string, newStatus: TaskStatus) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  }, []);
  
  const handleAddComment = useCallback((taskId: string, commentText: string) => {
    const newComment: Comment = {
      id: `c${Date.now()}`,
      user: USERS[0], // Mocking as current user
      text: commentText,
      timestamp: 'Just now',
    };

    let updatedTask: Task | undefined;

    const newTasks = tasks.map(task => {
      if (task.id === taskId) {
        updatedTask = {
          ...task,
          comments: [...task.comments, newComment],
        };
        return updatedTask;
      }
      return task;
    });

    setTasks(newTasks);

    if (selectedTask && selectedTask.id === taskId && updatedTask) {
      setSelectedTask(updatedTask); // Update the panel view immediately
    }
  }, [tasks, selectedTask]);

  const filteredTasks = selectedProjectId
    ? tasks.filter(task => task.projectId === selectedProjectId)
    : tasks;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f1a] to-[#0f0b24] text-gray-200 flex overflow-hidden">
      <Sidebar currentView={view} setView={handleSetView} />
      <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto">
        {view === 'dashboard' && <Dashboard onTaskSelect={handleTaskSelect} onProjectSelect={handleProjectSelect} />}
        {view === 'kanban' && (
          <KanbanBoard 
            tasks={filteredTasks}
            onTaskSelect={handleTaskSelect} 
            onTaskStatusChange={handleTaskStatusChange}
            selectedProjectId={selectedProjectId}
            onClearFilter={() => setSelectedProjectId(null)}
          />
        )}
        {view === 'upgrade' && <UpgradePage />}
      </main>
      <TaskDetailPanel task={selectedTask} onClose={handleClosePanel} onAddComment={handleAddComment} />
    </div>
  );
};

export default App;
