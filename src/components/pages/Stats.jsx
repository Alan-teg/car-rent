

// ========== STATS CARDS COMPONENT ==========
const StatsCards = () => {
  const stats = [
    { 
      label: 'Income', 
      amount: '$9460.00', 
      change: '1.5%', 
      changeType: 'down', 
      compareText: 'Compared to $9400 yesterday',
      lastWeek: '$29658.00', 
      period: 'Today' 
    },
    { 
      label: 'Expenses', 
      amount: '$5660.00', 
      change: '2.5%', 
      changeType: 'up', 
      compareText: 'Compared to $5240 yesterday',
      lastWeek: '$22958.00', 
      period: 'Today' 
    }
  ];

  return (
    <div className="mb-6 space-y-4">
      {stats.map((stat, index) => (
        <div key={index} className="p-6 bg-white rounded-lg shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-600">{stat.label}</span>
            <span className="text-xs text-gray-500">{stat.period}</span>
          </div>
          <div className="mb-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">{stat.amount}</span>
              <span className={`text-sm flex items-center ${stat.changeType === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                {stat.changeType === 'up' ? '↑' : '↓'} {stat.change}
              </span>
            </div>
          </div>
          <div className="text-xs text-gray-500">
            <p>{stat.compareText}</p>
            <p className="mt-1">Last week {stat.label.toLowerCase()}: <span className="font-semibold text-gray-700">{stat.lastWeek}</span></p>
          </div>
        </div>
      ))}
    </div>
  );
};



const DashboardPage = () => {
  return (
    <div>
      {/* Header */}
      
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-normal">Today's Statistics</h1>
            <p className="text-sm text-gray-500">Tue, 14 Nov 2022, 11:30 AM</p>
          </div>
        </div>
      

      {/* Stats section */}
      <div className="p-6">
        <StatsCards />
      </div>
    </div>
  );
};

export default DashboardPage;


