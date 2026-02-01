import { useState } from 'react';
import { 
  Map, 
  AlertCircle, 
  CheckCircle, 
  Megaphone, 
  Users, 
  Settings
} from 'lucide-react';

export default function Sidebar({ activeView, setActiveView }) {
  const [isOpen] = useState(true);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Map },
    { id: 'incidents', label: 'Incidents', icon: AlertCircle },
    { id: 'verification', label: 'Verification', icon: CheckCircle },
    { id: 'broadcast', label: 'Broadcast', icon: Megaphone },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className={`h-full flex-shrink-0 transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'}`}>
      <div className="glassmorphic h-full rounded-2xl flex flex-col p-4 m-4">

        {/* Header */}
        <div className="mb-2">
          {isOpen && (
            <div>
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">BEACON</div>
              <p className="text-xs text-slate-500">Emergency</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                title={item.label}
                className={`relative w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all group ${
                  isActive
                    ? 'bg-[#2596be]/30 border border-[#2596be]/60 text-[#2596be]'
                    : 'text-slate-400 hover:bg-[#2596be]/10'
                }`}
              >
                {/* Hover / Active Glow */}
                <div
                  className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${
                    isActive ? 'bg-[#2596be]/20' : 'bg-[#2596be]/5'
                  }`}
                />

                <Icon size={20} className="relative z-10 flex-shrink-0" />
                {isOpen && (
                  <span className="relative z-10 text-sm font-medium">
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-white/10 pt-4">
          {isOpen ? (
            <p className="text-xs text-slate-500 text-center">v1.0</p>
          ) : (
            <div className="w-8 h-8 mx-auto bg-gradient-to-br from-[#2596be] to-[#1fa7d6] rounded-lg flex items-center justify-center">
              <span className="text-xs font-bold text-white">B</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
