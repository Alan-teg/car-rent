// ========== EARNING SUMMARY COMPONENT ==========
const EarningSummary = () => {
  const months = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
  const heights = [45, 65, 55, 70, 75, 68];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold">Earning Summary</h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-gray-600">Last 6 months</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 rounded-full bg-gray-300"></div>
            <span className="text-gray-600">Same period last year</span>
          </div>
          <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
            Mar 2022 - Oct 2022
            <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
      
      <div className="relative">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-xs text-gray-500">
          <span>$400k</span>
          <span>$200k</span>
          <span>$100k</span>
          <span>$0.00</span>
        </div>
        
        {/* Chart */}
        <div className="ml-12 h-64 flex items-end justify-between gap-4 border-b border-l border-gray-200">
          {months.map((month, i) => (
            <div key={month} className="flex-1 flex flex-col items-center">
              <div 
                className="w-full bg-blue-200 rounded-t relative"
                style={{ height: `${heights[i]}%` }}
              >
                <div 
                  className="absolute inset-0 bg-blue-500 rounded-t opacity-60"
                  style={{ height: '100%' }}
                ></div>
              </div>
              <span className="text-xs text-gray-500 mt-2">{month}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default EarningSummary;