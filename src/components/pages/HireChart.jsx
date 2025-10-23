// ========== HIRE VS CANCEL CHART COMPONENT ==========
const HireVsCancelChart = () => {
  return (
    <div className="p-6 mb-6 bg-white rounded-lg shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-600">Hire vs Cancel</span>
        <span className="text-xs text-gray-500">Today</span>
      </div>
      <div className="flex justify-center mb-6">
        <div className="relative w-48 h-48">
          <svg viewBox="0 0 100 100" className="transform -rotate-90">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#ef4444" strokeWidth="20" strokeDasharray="136 251" />
            <circle cx="50" cy="50" r="40" fill="none" stroke="#3b82f6" strokeWidth="20" strokeDasharray="136 251" strokeDashoffset="-136" />
            <circle cx="50" cy="50" r="40" fill="none" stroke="#10b981" strokeWidth="20" strokeDasharray="50 337" strokeDashoffset="-272" />
          </svg>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-sm">Total Hired</span>
          </div>
          <span className="text-sm font-semibold">54% ↑</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm">Total Canceled</span>
          </div>
          <span className="text-sm font-semibold">20% ↑</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-sm">Total Pending</span>
          </div>
          <span className="text-sm font-semibold">26% ↓</span>
        </div>
      </div>
    </div>
  );
};

export default HireVsCancelChart;