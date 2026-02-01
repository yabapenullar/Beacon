import { AlertCircle, TrendingUp, Clock } from 'lucide-react';

export default function TopBar({ stats }) {
  return (
    <div className="h-28 px-8 bg-gradient-to-r from-[#151c1f]/95 to-[#0a1114]/95 border-b border-[#2596be]/30 backdrop-blur-xl">
      
      {/* 3-column grid */}
      <div className="grid grid-cols-[1fr_auto_1fr] h-full items-center">
        
        {/* Left spacer (balances right user card) */}
        <div />

        {/* Center: Status Cards */}
        <div className="flex justify-center gap-6 items-center">
          
          {/* Active Units */}
          <div className="group">
            <div className="relative bg-[#151c1f]/60 backdrop-blur-lg border border-[#2596be]/50 rounded-xl px-6 py-3 transition-all group-hover:border-[#2596be] glow-blue">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-lg bg-[#2596be]/30 flex items-center justify-center">
                <TrendingUp size={28} className="text-[#2596be]" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    Units Active
                  </p>
                  <p className="text-4xl font-bold text-blue-300 mt-1">
                    {stats?.activeUnits || 0}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Active Incidents */}
          <div className="group">
            <div className="relative bg-slate-800/60 backdrop-blur-lg border border-red-400/40 rounded-xl px-6 py-3 transition-all group-hover:border-red-400/80 glow-red">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-lg bg-red-500/30 flex items-center justify-center">
                  <AlertCircle size={28} className="text-red-300" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    Incidents
                  </p>
                  <p className="text-4xl font-bold text-red-300 mt-1">
                    {stats?.activeIncidents || 0}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Pending */}
          <div className="group">
            <div className="relative bg-slate-800/60 backdrop-blur-lg border border-orange-400/40 rounded-xl px-6 py-3 transition-all group-hover:border-orange-400/80 glow-orange">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-lg bg-orange-500/30 flex items-center justify-center">
                  <Clock size={28} className="text-orange-300" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    Pending
                  </p>
                  <p className="text-4xl font-bold text-orange-300 mt-1">
                    {stats?.pendingVerification || 0}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right: User Status */}
        <div className="flex justify-end">
          <div className="group">
            <div className="relative bg-slate-800/60 backdrop-blur-lg border border-green-400/40 rounded-xl px-5 py-3 transition-all group-hover:border-green-400/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-white">A</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Admin Officer</p>
                  <p className="text-xs text-green-300 mt-0.5">● Online</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
