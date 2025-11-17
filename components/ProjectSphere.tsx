
import React from 'react';
import type { Project } from '../types';

interface ProjectSphereProps {
  project: Project;
}

const statusStyles = {
  'on-track': {
    gradient: 'from-green-500/70 to-cyan-500/70',
    shadow: 'shadow-[0_0_30px_rgba(16,185,129,0.5)]',
    glow: 'from-green-400/80 to-cyan-400/80',
  },
  'at-risk': {
    gradient: 'from-yellow-500/70 to-orange-500/70',
    shadow: 'shadow-[0_0_30px_rgba(245,158,11,0.5)]',
    glow: 'from-yellow-400/80 to-orange-400/80',
  },
  'off-track': {
    gradient: 'from-red-500/70 to-purple-500/70',
    shadow: 'shadow-[0_0_30px_rgba(239,68,68,0.5)]',
    glow: 'from-red-400/80 to-purple-400/80',
  },
};

const ProjectSphere: React.FC<ProjectSphereProps> = ({ project }) => {
  const styles = statusStyles[project.status];

  return (
    <div className="group relative aspect-square flex items-center justify-center p-4">
      <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${styles.gradient} ${styles.shadow} sphere-pulse transition-all duration-500 group-hover:shadow-[0_0_45px_rgba(255,255,255,0.3)]`}>
        <div className="relative w-full h-full sphere-rotate" style={{ transformStyle: 'preserve-3d' }}>
          <div className="absolute inset-0 rounded-full" style={{
            background: `radial-gradient(circle at 25% 25%, white 0%, rgba(255,255,255,0) 30%)`,
            filter: 'blur(5px)',
            opacity: 0.3
          }} />
          <div className="absolute inset-0 rounded-full opacity-60" style={{
            background: `radial-gradient(circle at 60% 70%, ${styles.gradient.split(' ')[0].replace('/70', '/20')} 0%, rgba(255,255,255,0) 40%)`,
          }} />
        </div>
      </div>
      
      <div className="relative z-10 text-center text-white">
        <h4 className="font-bold text-lg leading-tight">{project.name}</h4>
        <p className="text-sm opacity-80">{project.status.replace('-', ' ')}</p>
      </div>
      
      {/* Hover Tooltip */}
      <div className="absolute z-20 bottom-full mb-2 w-48 p-3 rounded-lg bg-black/50 backdrop-blur-md border border-white/10 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <span className="font-bold text-lg">{project.progress}%</span>
        <div className="w-full bg-gray-600/50 rounded-full h-1.5 mt-1">
          <div className={`bg-gradient-to-r ${styles.glow} h-1.5 rounded-full`} style={{ width: `${project.progress}%` }}></div>
        </div>
        <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-black/50"></div>
      </div>
    </div>
  );
};

export default ProjectSphere;
