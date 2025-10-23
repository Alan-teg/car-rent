import React, { useState } from 'react';
import { Bell, Search } from 'lucide-react';

function SearchComponent() {
  const [searchQuery, setSearchQuery] = useState('');
  const [notificationCount] = useState();

  return (
    <div className="flex items-center justify-end gap-6 mb-6">
      {/* Notification Bell */}
      <div className="relative cursor-pointer">
        <Bell className="w-6 h-6 text-gray-600 transition-colors hover:text-gray-800" />
        {notificationCount > 0 && (
          <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[11px] text-white font-medium">
            {notificationCount}
          </span>
        )}
      </div>

      {/* Search Bar */}
      <div className="relative w-96">
        <input
          type="text"
          placeholder="Search here"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-md border border-gray-300 bg-white py-2.5 pl-4 pr-12 text-sm text-gray-700 placeholder-gray-400 shadow-sm focus:border-gray-400 focus:outline-none transition-all"
        />
        <button className="absolute text-gray-400 -translate-y-1/2 right-3 top-1/2 hover:text-gray-600">
          <Search className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export default SearchComponent;