import React from 'react';
const Car = (props) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M3 13l2-4h14l2 4v6a1 1 0 01-1 1h-1a1 1 0 01-1-1v-1H6v1a1 1 0 01-1 1H4a1 1 0 01-1-1v-6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="7.5" cy="17.5" r="1.5" fill="currentColor"/>
    <circle cx="16.5" cy="17.5" r="1.5" fill="currentColor"/>
  </svg>
);

const ChevronDown = (props) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const Calendar = (props) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 3v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 3v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 11h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CarAvailability = () => {
  return (
    <div shadow-sm>
      <div className="p-6 mb-6 bg-white rounded-lg shadow-sm">
        <h2 className="mb-4 text-lg font-bold">Car Availabilty</h2>
        <div className="flex gap-4">
          <div className="flex items-center flex-1 gap-2 px-4 py-2 rounded-lg bg-gray-50">
            <Car className="w-5 h-5 text-gray-600" />
            <select className="w-full text-sm bg-transparent border-none outline-none">
              <option>Car number</option>
              <option>6465</option>
              <option>5665</option>
              <option>1755</option>
            </select>
            <ChevronDown className="w-4 h-4 text-gray-600" />
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-50">
            <Calendar className="w-5 h-5 text-gray-600" />
            <span className="text-sm">Nov 20, 2022</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-50">
            <span className="text-sm">10 AM</span>
            <ChevronDown className="w-4 h-4" />
          </div>
          <button className="px-8 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
            Check
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarAvailability;