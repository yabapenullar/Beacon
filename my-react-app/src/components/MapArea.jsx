import { MapPin } from 'lucide-react';

export default function MapArea({ onPinClick }) {
  // Mock incident pins
  const pins = [
    { id: 1, lat: 40, lng: 60, status: 'critical', label: 'Fire at Main St' },
    { id: 2, lat: 45, lng: 55, status: 'active', label: 'Medical Emergency' },
    { id: 3, lat: 35, lng: 65, status: 'responded', label: 'Resolved Incident' },
  ];

  const handlePinClick = (pin) => {
    if (onPinClick) {
      onPinClick(pin);
    }
  };

  return (
    <div className="flex-1 bg-slate-800 relative overflow-hidden flex items-center justify-center">
      {/* Desaturated map placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800 opacity-70"></div>

      {/* Pins */}
      <div className="absolute inset-0">
        {pins.map((pin) => (
          <button
            key={pin.id}
            onClick={() => handlePinClick(pin)}
            style={{ 
              position: 'absolute',
              left: `${pin.lng}%`,
              top: `${pin.lat}%`,
              transform: 'translate(-50%, -50%)'
            }}
            className="group relative"
          >
            {/* Pin marker */}
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-transform hover:scale-110 ${
              pin.status === 'critical' 
                ? 'bg-red-100 border-red-500' 
                : pin.status === 'active'
                ? 'bg-blue-100 border-blue-500'
                : 'bg-green-100 border-green-500'
            }`}>
              <MapPin size={16} className={
                pin.status === 'critical' 
                  ? 'text-red-600' 
                  : pin.status === 'active'
                  ? 'text-blue-600'
                  : 'text-green-600'
              } />
            </div>
            
            {/* Tooltip on hover */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-slate-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {pin.label}
            </div>
          </button>
        ))}
      </div>

      {/* Center label */}
      <div className="relative z-10 text-center">
        <p className="text-slate-300 font-semibold">Emergency Response Map</p>
        <p className="text-slate-400 text-sm">Click pins for incident details</p>
      </div>
    </div>
  );
}
