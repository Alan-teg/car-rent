// ========== LIVE CAR STATUS COMPONENT ==========
const LiveCarStatus = () => {
  const carStatus = [
    { id: 1, carNo: 6465, driver: 'Alex Noman', status: 'Completed', earning: '$35.44', statusColor: 'green' },
    { id: 2, carNo: 5665, driver: 'Razib Rahman', status: 'Pending', earning: '$0.00', statusColor: 'blue' },
    { id: 3, carNo: 1755, driver: 'Luke Norton', status: 'In route', earning: '$23.50', statusColor: 'red' }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold">Live Car Status</h2>
        <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h18M6 12h12M10 19h4" />
          </svg>
          Filter
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left text-xs font-medium text-gray-500 pb-3">No.</th>
              <th className="text-left text-xs font-medium text-gray-500 pb-3">Car no.</th>
              <th className="text-left text-xs font-medium text-gray-500 pb-3">Driver</th>
              <th className="text-left text-xs font-medium text-gray-500 pb-3">Status</th>
              <th className="text-left text-xs font-medium text-gray-500 pb-3">Earning</th>
              <th className="text-left text-xs font-medium text-gray-500 pb-3"></th>
            </tr>
          </thead>
          <tbody>
            {carStatus.map((car) => (
              <tr key={car.id} className="border-b">
                <td className="py-4 text-sm">{car.id}</td>
                <td className="py-4 text-sm font-medium">{car.carNo}</td>
                <td className="py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                    <span className="text-sm">{car.driver}</span>
                  </div>
                </td>
                <td className="py-4">
                  <span className="inline-flex items-center gap-1 text-sm">
                    <div className={`w-2 h-2 rounded-full ${
                      car.statusColor === 'green' ? 'bg-green-500' : 
                      car.statusColor === 'blue' ? 'bg-blue-500' : 'bg-red-500'
                    }`}></div>
                    {car.status}
                  </span>
                </td>
                <td className="py-4 text-sm font-medium">{car.earning}</td>
                <td className="py-4">
                  <button className="bg-blue-600 text-white px-5 py-1.5 rounded text-sm hover:bg-blue-700">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LiveCarStatus;