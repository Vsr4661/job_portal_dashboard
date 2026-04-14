import React, { useContext, useState, useMemo, useEffect } from 'react';
import { JobContext } from '../context/JobContext';
import JobCard from '../components/JobCard';
import Sidebar from '../components/Sidebar';
import SearchBar from '../components/SearchBar';
import { useDebounce } from '../hooks/useDebounce';

const PAGE_SIZE = 9;

const Jobs = () => {
  const { jobs, loading } = useContext(JobContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ location: '', type: '' });
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchSearch = job.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) || 
                          job.description.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      const matchLocation = filters.location ? job.location === filters.location : true;
      const matchType = filters.type ? job.type === filters.type : true;
      return matchSearch && matchLocation && matchType;
    });
  }, [jobs, debouncedSearchTerm, filters]);

  const totalPages = Math.ceil(filteredJobs.length / PAGE_SIZE);
  const currentJobs = filteredJobs.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  // Reset page strictly if list changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentPage(1);
  }, [debouncedSearchTerm, filters]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-12">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">Find Your Next Job</h1>
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-1/4">
          <Sidebar filters={filters} setFilters={setFilters} />
        </div>

        {/* Job Listings */}
        <div className="w-full lg:w-3/4 flex flex-col">
          <div className="mb-6 flex justify-between items-center bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
            <span className="text-gray-600 dark:text-gray-300 font-medium">
              Showing <span className="text-indigo-600 dark:text-indigo-400 font-bold">{filteredJobs.length}</span> jobs
            </span>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-20 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No jobs found</h3>
              <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {currentJobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-auto pt-6 flex justify-center items-center gap-2">
              <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg disabled:opacity-50 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                Previous
              </button>
              <div className="flex items-center gap-2">
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-10 h-10 rounded-lg font-medium transition ${currentPage === i + 1 ? 'bg-indigo-600 text-white shadow-md' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg disabled:opacity-50 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
