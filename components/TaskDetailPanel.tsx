import React, { useState } from 'react';
import type { Task } from '../types';

interface TaskDetailPanelProps {
  task: Task | null;
  onClose: () => void;
  onAddComment: (taskId: string, commentText: string) => void;
}

const TaskDetailPanel: React.FC<TaskDetailPanelProps> = ({ task, onClose, onAddComment }) => {
  const [newComment, setNewComment] = useState('');

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (task && newComment.trim()) {
      onAddComment(task.id, newComment.trim());
      setNewComment('');
    }
  };

  if (!task) {
    return null;
  }

  return (
    <div className={`fixed top-0 right-0 h-full w-full md:w-1/3 xl:w-1/4 bg-gray-900/50 backdrop-blur-xl border-l border-white/10 shadow-2xl transition-transform duration-500 ease-in-out ${task ? 'translate-x-0' : 'translate-x-full'} z-50 flex flex-col`}>
      <div className="p-6 flex items-center justify-between border-b border-white/10 flex-shrink-0">
        <h2 className="text-xl font-bold text-white">Task Details</h2>
        <button onClick={onClose} className="p-2 rounded-full text-gray-400 hover:bg-white/10 hover:text-white transition-colors duration-200" aria-label="Close task details">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="p-6 overflow-y-auto flex-grow">
        <h3 className="text-2xl font-bold text-gray-100 mb-4">{task.title}</h3>
        <p className="text-gray-300 mb-6">{task.description}</p>

        <div className="mb-6">
          <h4 className="font-semibold text-gray-400 mb-2 text-sm">Assigned To</h4>
          <div className="flex space-x-2">
            {task.assignedTo.map(user => (
              <div key={user.id} className="flex items-center" title={user.name}>
                <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full border-2 border-cyan-500/50" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-gray-400 mb-3 text-sm">Comments</h4>
          <div className="space-y-4">
            {task.comments.map(comment => (
              <div key={comment.id} className="flex items-start">
                <img src={comment.user.avatarUrl} alt={comment.user.name} className="w-8 h-8 rounded-full mr-3 mt-1 flex-shrink-0" />
                <div>
                  <div className="bg-white/5 p-3 rounded-lg rounded-tl-none">
                    <p className="text-sm text-gray-200">{comment.text}</p>
                  </div>
                  <div className="text-xs text-gray-500 mt-1 flex items-center">
                    <span className="font-semibold text-gray-400 mr-2">{comment.user.name}</span>
                    <span>&middot;</span>
                    <span className="ml-2">{comment.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-white/10 flex-shrink-0">
        <form onSubmit={handleSubmitComment} className="relative">
          <input
            type="text"
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="w-full bg-black/30 rounded-full py-2 pl-4 pr-12 text-gray-200 placeholder-gray-500 border border-transparent focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-cyan-500 text-gray-900 hover:bg-cyan-400 transition-colors disabled:bg-gray-500" aria-label="Send comment" disabled={!newComment.trim()}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.428A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default TaskDetailPanel;