import React from 'react';
import { Filter } from 'lucide-react';

const Sidebar = ({ filters, setFilters }) => {
  const locations = ['Remote', 'New York, NY', 'San Francisco, CA', 'London, UK', 'Berlin, Germany'];
  const types = ['Full-time', 'Part-time', 'Contract', 'Internship'];

  const handleLocationChange = (loc) => {
    setFilters(prev => ({ ...prev, location: prev.location === loc ? '' : loc }));
  };

  const handleTypeChange = (type) => {
    setFilters(prev => ({ ...prev, type: prev.type === type ? '' : type }));
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 sticky top-24">
      <div className="flex items-center gap-2 mb-6">
        <Filter className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Filters</h2>
      </div>

      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 dark:text-gray-200 mb-3 text-sm tracking-wider uppercase">Job Type</h3>
        <div className="space-y-3">
          {types.map(type => (
            <label key={type} className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center">
                <input 
                  type="checkbox" 
                  checked={filters.type === type}
                  onChange={() => handleTypeChange(type)}
                  className="appearance-none w-5 h-5 border-2 border-gray-300 dark:border-gray-600 rounded-md checked:bg-indigo-600 checked:border-indigo-600 transition-colors cursor-pointer peer"
                />
                <svg className="w-3 h-3 text-white absolute pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <span className="text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{type}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-200 mb-3 text-sm tracking-wider uppercase">Location</h3>
        <div className="space-y-3">
          {locations.map(loc => (
            <label key={loc} className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center">
                <input 
                  type="checkbox" 
                  checked={filters.location === loc}
                  onChange={() => handleLocationChange(loc)}
                  className="appearance-none w-5 h-5 border-2 border-gray-300 dark:border-gray-600 rounded-md checked:bg-indigo-600 checked:border-indigo-600 transition-colors cursor-pointer peer"
                />
                <svg className="w-3 h-3 text-white absolute pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <span className="text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{loc}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
