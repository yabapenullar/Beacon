import { useState } from 'react';
import { AlertCircle, MapPin, Navigation2, Check, X } from 'lucide-react';

export default function IncidentVerification() {
  const [selectedIncident, setSelectedIncident] = useState(null);

  // Mock pending incidents for verification
  const pendingIncidents = [
    {
      id: 1,
      type: 'Fire Report',
      location: '123 Main Street',
      time: '5 mins ago',
      reporterId: 'REP-001',
      gpsAccuracy: '8.3m',
      description: 'Large fire visible from street level with thick black smoke',
      photoUrl: '/placeholder-fire.jpg',
    },
    {
      id: 2,
      type: 'Medical Emergency',
      location: '456 Hospital Road',
      time: '12 mins ago',
      reporterId: 'REP-002',
      gpsAccuracy: '12.1m',
      description: 'Person collapsed in public area, unconscious',
      photoUrl: '/placeholder-medical.jpg',
    },
    {
      id: 3,
      type: 'Flood Report',
      location: '789 Low Area',
      time: '24 mins ago',
      reporterId: 'REP-003',
      gpsAccuracy: '15.5m',
      description: 'Water rising rapidly in residential area, residents evacuating',
      photoUrl: '/placeholder-flood.jpg',
    },
  ];

  const handleSelectIncident = (incident) => {
    setSelectedIncident(incident);
  };

  return (
    <div className="flex flex-col h-full bg-[#151c1f]">
      {/* Header */}
      <div className="bg-[#1a2329] border-b border-[#2596be]/20 px-6 py-4">
        <h1 className="text-2xl font-bold text-white">INCIDENT VERIFICATION</h1>
        <p className="text-sm text-slate-400 mt-1">Review and verify pending incident reports</p>
      </div>

      {/* Main content - Split screen */}
      <div className="flex flex-1 overflow-hidden gap-4 p-4">
        {/* Left side: Pending List (35%) */}
        <div className="w-2/5 bg-[#1a2329]/80 rounded-lg border border-[#2596be]/30 flex flex-col overflow-hidden">
          <div className="p-3 border-b border-slate-700">
            <div className="font-bold text-white text-sm">PENDING REPORTS</div>
            <p className="text-xs text-slate-400 mt-1">{pendingIncidents.length} awaiting verification</p>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-2">
            <div className="space-y-2">
              {pendingIncidents.map((incident) => (
                <button
                  key={incident.id}
                  onClick={() => handleSelectIncident(incident)}
                  className={`w-full px-3 py-2 text-left transition-colors border-l-2 rounded ${
                    selectedIncident?.id === incident.id
                      ? 'bg-[#2596be]/25 border-l-[#2596be]'
                      : 'bg-[#151c1f] border-l-transparent hover:bg-[#1a2329]'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <div className="w-6 h-6 rounded bg-orange-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <AlertCircle size={14} className="text-orange-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-white text-xs">{incident.type}</p>
                      <p className="text-xs text-slate-400 mt-0.5 truncate flex items-center gap-1">
                        <MapPin size={10} />
                        {incident.location}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{incident.time}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right side: Review Workspace (65%) */}
        <div className="flex-1 bg-[#1a2329]/80 rounded-lg border border-[#2596be]/30 flex flex-col overflow-hidden">
          {selectedIncident ? (
            <>
              {/* Photo/Video area */}
              <div className="h-64 bg-slate-800 flex items-center justify-center border-b border-slate-700 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center relative">
                  {/* Placeholder for image */}
                  <div className="text-center text-slate-400">
                    <div className="w-16 h-16 rounded-full bg-slate-700 mx-auto mb-2 flex items-center justify-center">
                      <AlertCircle size={32} className="text-slate-500" />
                    </div>
                    <p className="font-medium">Photo/Video Evidence</p>
                    <p className="text-xs mt-1">Not loaded in demo</p>
                  </div>
                </div>
              </div>

              {/* Info grid and details */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-6">
                  {/* Type and Status */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-400 uppercase block mb-2">Incident Type</label>
                      <p className="text-white font-semibold">{selectedIncident.type}</p>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-400 uppercase block mb-2">Status</label>
                      <span className="inline-block bg-orange-900 text-orange-200 text-xs font-bold px-3 py-1 rounded">
                        PENDING REVIEW
                      </span>
                    </div>
                  </div>

                  {/* GPS Accuracy */}
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase block mb-2">GPS Accuracy</label>
                    <div className="flex items-center gap-2">
                      <Navigation2 size={16} className="text-blue-400" />
                      <p className="text-white font-semibold">{selectedIncident.gpsAccuracy}</p>
                      <span className="text-xs text-slate-400">(High confidence)</span>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase block mb-2">Description</label>
                    <p className="text-slate-300 leading-relaxed bg-slate-800 p-3 rounded border border-slate-700">
                      {selectedIncident.description}
                    </p>
                  </div>

                  {/* Reporter Info */}
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase block mb-2">Reporter ID</label>
                    <p className="text-slate-300 font-mono font-semibold">{selectedIncident.reporterId}</p>
                  </div>

                  {/* Location */}
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase block mb-2">Location</label>
                    <p className="text-slate-300">{selectedIncident.location}</p>
                  </div>
                </div>
              </div>

              {/* Sticky action bar */}
              <div className="p-4 border-t border-slate-700 bg-slate-800 flex gap-3">
                <button className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                  <Check size={18} />
                  ASSIGN PERSONNEL
                </button>
                <button className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                  <X size={18} />
                  MARK AS SPAM
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-slate-400">
              <div className="text-center">
                <AlertCircle size={48} className="mx-auto mb-4 opacity-50" />
                <p className="font-medium">No incident selected</p>
                <p className="text-sm">Select a report from the list to review</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
