
import React from 'react';

// Icon components defined in the same file for simplicity
const DashboardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
  </svg>
);

const KanbanIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
  </svg>
);

const UpgradeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
);

const LogoIcon = () => (
    <svg viewBox="0 0 100 100" className="h-8 w-8 text-cyan-400" fill="currentColor">
      <path d="M50 0L93.3 25v50L50 100L6.7 75v-50L50 0zm0 10L16.7 30v40L50 90l33.3-20V30L50 10z"/>
      <path d="M50 20l25 15v20L50 70 25 55V35L50 20z" opacity="0.6"/>
    </svg>
)

type View = 'dashboard' | 'kanban' | 'upgrade';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center justify-start py-3 px-4 my-1 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 ${
      isActive
        ? 'bg-cyan-500/20 text-cyan-300 shadow-[0_0_15px_rgba(56,189,248,0.4)]'
        : 'text-gray-400 hover:bg-white/10 hover:text-white'
    }`}
  >
    {icon}
    <span className="ml-4 font-semibold">{label}</span>
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  return (
    <nav className="w-64 bg-black/20 backdrop-blur-sm border-r border-white/10 p-4 flex-shrink-0 flex flex-col">
        <div className="flex items-center mb-10">
            <LogoIcon />
            <h1 className="text-xl font-bold ml-2 text-gray-100">TaskFlow</h1>
        </div>
      <div className="flex-grow">
        <NavItem
          icon={<DashboardIcon />}
          label="Dashboard"
          isActive={currentView === 'dashboard'}
          onClick={() => setView('dashboard')}
        />
        <NavItem
          icon={<KanbanIcon />}
          label="Projects Board"
          isActive={currentView === 'kanban'}
          onClick={() => setView('kanban')}
        />
        <NavItem
          icon={<UpgradeIcon />}
          label="Upgrade Plan"
          isActive={currentView === 'upgrade'}
          onClick={() => setView('upgrade')}
        />
      </div>
      <div className="mt-auto">
        <div className="p-4 rounded-lg bg-gradient-to-tr from-indigo-600/30 to-purple-600/30">
          <h3 className="font-bold text-white">Upgrade Your Plan</h3>
          <p className="text-sm text-gray-300 mt-1">Unlock advanced features and boost your team's productivity.</p>
          <button 
            onClick={() => setView('upgrade')}
            className="w-full mt-4 bg-cyan-500 text-gray-900 font-bold py-2 rounded-lg hover:bg-cyan-400 transition-colors duration-200">
            Upgrade
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;
