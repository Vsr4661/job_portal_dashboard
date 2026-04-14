import React, { useContext } from 'react';
import { JobContext } from '../context/JobContext';
import JobCard from '../components/JobCard';
import { CheckCircle } from 'lucide-react';

const AppliedJobs = () => {
  const { appliedJobs, role } = useContext(JobContext);

  if (role !== 'user') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Access Denied</h2>
        <p className="text-gray-600 dark:text-gray-400">Please switch to User mode to view applied jobs.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
      <div className="flex items-center gap-3 mb-10">
        <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-xl text-green-600 dark:text-green-400">
          <CheckCircle className="w-8 h-8"/>
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Applied Jobs</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">You have applied to {appliedJobs.length} jobs.</p>
        </div>
      </div>

      {appliedJobs.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-24 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700">
          <CheckCircle className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-6" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No applications yet</h3>
          <p className="text-gray-500 dark:text-gray-400 max-w-md text-center">
            Find an interesting job and apply to kickstart your career.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {appliedJobs.map(job => (
            <JobCard key={`applied-${job.id}`} job={job} />
          ))}
        </div>
      )}
    </div>
  );
};

export default AppliedJobs;
