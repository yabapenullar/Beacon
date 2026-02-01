import { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import CommandCenter from './views/CommandCenter';
import IncidentVerification from './views/IncidentVerification';
import SystemBroadcast from './views/SystemBroadcast';
import UserManagement from './views/UserManagement';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const stats = {
    activeUnits: 12,
    activeIncidents: 4,
    pendingVerification: 3,
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <CommandCenter />;
      case 'verification':
        return <IncidentVerification />;
      case 'broadcast':
        return <SystemBroadcast />;
      case 'users':
        return <UserManagement />;
      default:
        return <CommandCenter />;
    }
  };

  return (
    <div className="w-full h-screen overflow-hidden bg-gradient-to-br from-[#151c1f] via-[#2596be] to-[#151c1f] flex flex-col antialiased">
      
      {/* Root flex wrapper */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* Main horizontal layout */}
        <div className="relative flex flex-1 overflow-hidden">
          
          {/* Sidebar */}
          <Sidebar
            activeView={activeView}
            setActiveView={setActiveView}
          />

          {/* Main content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            
            {/* Top bar */}
            <TopBar stats={stats} />

            {/* Active view */}
            <div className="flex-1 overflow-hidden">
              {renderView()}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
