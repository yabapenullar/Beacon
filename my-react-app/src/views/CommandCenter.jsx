import { useState } from 'react';
import { AlertCircle, MapPin, X, Clock } from 'lucide-react';

export default function CommandCenter() {
  const [selectedIncident, setSelectedIncident] = useState(null);

  // Mock incidents data
  const incidents = [
    {
      id: 1,
      type: 'Fire',
      icon: AlertCircle,
      time: '2 mins ago',
      address: '123 Main Street, Barangay 1',
      status: 'critical',
      statusLabel: 'CRITICAL',
    },
    {
      id: 2,
      type: 'Medical',
      icon: AlertCircle,
      time: '15 mins ago',
      address: '456 Hospital Road, Barangay 2',
      status: 'active',
      statusLabel: 'ACTIVE',
    },
    {
      id: 3,
      type: 'Traffic',
      icon: AlertCircle,
      time: '28 mins ago',
      address: '789 Highway Avenue, Barangay 3',
      status: 'responded',
      statusLabel: 'RESPONDED',
    },
    {
      id: 4,
      type: 'Flood Report',
      icon: AlertCircle,
      time: '45 mins ago',
      address: '321 Low-lying Area, Barangay 4',
      status: 'pending',
      statusLabel: 'PENDING',
    },
  ];

  return (
    <div className="w-full h-full flex gap-4 p-4 bg-[#151c1f]">
      {/* Left: Incident Queue */}
      <div className="w-96 glassmorphic rounded-2xl p-6 flex flex-col overflow-hidden">
        <h2 className="text-lg font-bold text-white mb-4">INCIDENT QUEUE</h2>
        <div className="flex-1 overflow-y-auto space-y-2">
          {incidents.map((incident) => {
            const Icon = incident.icon;
            const isCritical = incident.status === 'critical';
            const isSelected = selectedIncident?.id === incident.id;
            
            return (
              <button
                key={incident.id}
                onClick={() => setSelectedIncident(incident)}
                className={`w-full p-4 text-left rounded-lg transition-all border-l-4 ${
                  isCritical
                    ? 'bg-red-950/40 border-l-red-600 hover:bg-red-900/50 glow-red'
                    : isSelected
                    ? 'bg-[#2596be]/20 border-l-[#2596be] hover:bg-[#2596be]/30'
                    : 'bg-[#1a2329]/40 border-l-transparent hover:bg-[#1a2329]/60'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Icon 
                    size={20} 
                    className={isCritical ? 'text-red-400 flex-shrink-0 mt-0.5' : 'text-blue-400 flex-shrink-0 mt-0.5'} 
                  />
                  <div className="flex-1 min-w-0">
                    <div className="mb-2">
                      <p className="font-semibold text-slate-900 text-sm">{incident.type}</p>
                      <span className={`text-xs font-bold px-2 py-1 rounded inline-block mt-1 ${
                        isCritical
                          ? 'bg-red-900/60 text-red-200 badge-critical'
                          : incident.status === 'active'
                          ? 'bg-blue-900/60 text-blue-200 badge-active'
                          : incident.status === 'responded'
                          ? 'bg-green-900/60 text-green-200 badge-responded'
                          : 'bg-slate-700/60 text-slate-300 badge-pending'
                      }`}>
                        {incident.statusLabel}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mb-1 truncate">{incident.address}</p>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock size={12} />
                      {incident.time}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Center: Map Area */}
      <div className="flex-1 glassmorphic rounded-2xl p-6 flex flex-col items-center justify-center">
        <MapPin size={64} className="text-blue-400/50 mb-4" />
        <h3 className="text-2xl font-bold text-white mb-2">Emergency Response Map</h3>
        <p className="text-slate-400">Satellite view active</p>
      </div>

      {/* Right: Details Panel */}
      {selectedIncident && (
        <div className="w-80 glassmorphic rounded-2xl p-6 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">DETAILS</h3>
            <button
              onClick={() => setSelectedIncident(null)}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X size={20} className="text-slate-300" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4">
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase mb-2">Type</p>
              <p className="text-white font-semibold">{selectedIncident.type}</p>
            </div>

            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase mb-2">Status</p>
              <span className={`text-xs font-bold px-3 py-1 rounded inline-block ${
                selectedIncident.status === 'critical'
                  ? 'bg-red-900/60 text-red-200 badge-critical'
                  : 'bg-blue-900/60 text-blue-200 badge-active'
              }`}>
                {selectedIncident.statusLabel}
              </span>
            </div>

            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase mb-2">Location</p>
              <p className="text-slate-300 text-sm">{selectedIncident.address}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase mb-2">Latitude</p>
                <p className="text-slate-300 font-mono text-sm">14.5995°N</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase mb-2">Longitude</p>
                <p className="text-slate-300 font-mono text-sm">120.9842°E</p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <button className="w-full bg-gradient-to-r from-[#2596be] to-[#1fa7d6] hover:from-[#2ba4d0] hover:to-[#24b2e0] text-white font-semibold py-2 px-4 rounded-lg transition-all">
                OPEN INCIDENT
              </button>
              <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-semibold py-2 px-4 rounded-lg transition-all">
                ACKNOWLEDGE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
