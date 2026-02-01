import { useState } from 'react';
import { Megaphone, AlertTriangle, AlertCircle, Info } from 'lucide-react';

export default function SystemBroadcast() {
  const [formData, setFormData] = useState({
    target: 'all',
    severity: 'info',
    title: '',
    message: '',
  });

  const [showPreview, setShowPreview] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSend = () => {
    if (formData.title && formData.message) {
      alert('Alert sent successfully!');
      setFormData({
        target: 'all',
        severity: 'info',
        title: '',
        message: '',
      });
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'danger':
        return 'bg-red-900/30 border-red-600/50';
      case 'warning':
        return 'bg-orange-900/30 border-orange-600/50';
      default:
        return 'bg-[#2596be]/30 border-[#2596be]/50';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'danger':
        return <AlertTriangle size={20} className="text-red-400" />;
      case 'warning':
        return <AlertCircle size={20} className="text-orange-400" />;
      default:
        return <Info size={20} className="text-[#2596be]" />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#151c1f]">
      {/* Header */}
      <div className="bg-[#1a2329] border-b border-[#2596be]/20 px-6 py-4">
        <h1 className="text-2xl font-bold text-white">SYSTEM BROADCAST</h1>
        <p className="text-sm text-slate-400 mt-1">Send alerts to residents and emergency responders</p>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-3xl mx-auto">
          <div className="bg-[#1a2329] rounded-lg border border-[#2596be]/30 p-6">
            {/* Form fields */}
            <div className="space-y-6">
              {/* Target Selection */}
              <div>
                <label className="text-sm font-semibold text-white block mb-3">
                  Target Audience
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all" 
                    style={{borderColor: formData.target === 'all' ? '#2596be' : '#3f4751', backgroundColor: formData.target === 'all' ? '#2596be/20' : '#151c1f'}}>
                    <input
                      type="radio"
                      name="target"
                      value="all"
                      checked={formData.target === 'all'}
                      onChange={handleInputChange}
                      className="w-4 h-4"
                    />
                    <span className="ml-3 font-medium text-white">All Residents</span>
                  </label>
                  <label className="flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all"
                    style={{borderColor: formData.target === 'area' ? '#2596be' : '#3f4751', backgroundColor: formData.target === 'area' ? '#2596be/20' : '#151c1f'}}>
                    <input
                      type="radio"
                      name="target"
                      value="area"
                      checked={formData.target === 'area'}
                      onChange={handleInputChange}
                      className="w-4 h-4"
                    />
                    <span className="ml-3 font-medium text-white">Specific Area</span>
                  </label>
                </div>
              </div>

              {/* Severity Selection */}
              <div>
                <label className="text-sm font-semibold text-white block mb-3">
                  Alert Severity
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'info', label: 'Info', bg: 'bg-[#2596be]/30', border: '#2596be', text: 'text-[#2596be]' },
                    { value: 'warning', label: 'Warning', bg: 'bg-orange-900/30', border: '#f97316', text: 'text-orange-400' },
                    { value: 'danger', label: 'Danger', bg: 'bg-red-900/30', border: '#ef4444', text: 'text-red-400' },
                  ].map(option => (
                    <label 
                      key={option.value}
                      className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${option.bg}`}
                      style={{borderColor: formData.severity === option.value ? option.border : '#3f4751'}}>
                      <input
                        type="radio"
                        name="severity"
                        value={option.value}
                        checked={formData.severity === option.value}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <span className={`ml-3 font-medium ${option.text}`}>{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="text-sm font-semibold text-white block mb-2">
                  Alert Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="E.g., Flood Warning - Zone A"
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-sm font-semibold text-white block mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Compose your alert message..."
                  rows="6"
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none"
                />
              </div>

              {/* Preview Section */}
              {(formData.title || formData.message) && (
                <div className={`p-4 rounded-lg border-2 ${
                  formData.severity === 'danger' ? 'bg-red-900 border-red-700' : 
                  formData.severity === 'warning' ? 'bg-orange-900 border-orange-700' : 
                  'bg-blue-900 border-blue-700'
                }`}>
                  <div className="flex items-start gap-3 mb-4">
                    {getSeverityIcon(formData.severity)}
                    <div className="flex-1">
                      <h3 className="font-bold text-white text-lg">
                        {formData.title || 'Alert Title'}
                      </h3>
                      <p className="text-sm text-slate-200 mt-2 whitespace-pre-wrap">
                        {formData.message || 'Message preview will appear here...'}
                      </p>
                    </div>
                  </div>

                  {/* Phone mockup preview */}
                  <div className="mt-6 bg-slate-800 rounded-lg border border-slate-700 p-4">
                    <div className="mx-auto max-w-xs">
                      <div className="bg-gray-900 rounded-2xl p-2 shadow-lg">
                        {/* Phone frame */}
                        <div className="bg-slate-800 rounded-lg overflow-hidden">
                          {/* Phone notch */}
                          <div className="bg-gray-900 h-6 flex items-center justify-center">
                            <div className="w-32 h-4 bg-gray-900 rounded-b-2xl"></div>
                          </div>

                          {/* Phone screen content */}
                          <div className="p-4 min-h-96 bg-slate-700">
                            <div className={`p-3 rounded-lg border-l-4 ${
                              formData.severity === 'danger' ? 'bg-red-900 border-l-red-600' :
                              formData.severity === 'warning' ? 'bg-orange-900 border-l-orange-600' :
                              'bg-blue-900 border-l-blue-600'
                            }`}>
                              <p className="text-xs font-bold text-slate-300 uppercase">Alert</p>
                              <h4 className="font-bold text-white text-sm mt-1">
                                {formData.title || 'Title'}
                              </h4>
                              <p className="text-xs text-slate-300 mt-2">
                                {formData.message ? formData.message.substring(0, 100) + (formData.message.length > 100 ? '...' : '') : 'Message...'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="mt-8 flex gap-3 justify-center">
              <button
                onClick={handleSend}
                disabled={!formData.title || !formData.message}
                className={`font-semibold py-3 px-8 rounded-lg transition-colors ${
                  formData.title && formData.message
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                }`}
              >
                SEND ALERT
              </button>
              <button
                onClick={() => setFormData({ target: 'all', severity: 'info', title: '', message: '' })}
                className="font-semibold py-3 px-8 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-900 transition-colors"
              >
                CLEAR FORM
              </button>
            </div>

            {/* Warning */}
            <div className="mt-6 p-3 bg-orange-50 border border-orange-200 rounded-lg text-sm text-orange-900">
              <p className="font-semibold mb-1">⚠️ Important</p>
              <p>Alerts sent through this system will be immediately delivered to all recipients. Ensure message accuracy before sending.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
