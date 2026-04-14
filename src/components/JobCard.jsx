import React, { useContext } from 'react';
import { JobContext } from '../context/JobContext';
import { MapPin, Briefcase, Bookmark, Clock, CheckCircle } from 'lucide-react';

const JobCard = ({ job }) => {
  const { role, savedJobs, appliedJobs, toggleSaveJob, applyForJob, deleteJob } = useContext(JobContext);
  
  const isSaved = savedJobs.some(j => j.id === job.id);
  const isApplied = appliedJobs.some(j => j.id === job.id);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 dark:border-gray-700 flex flex-col h-full transform hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white capitalize">{job.title}</h3>
          <p className="text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1 text-sm">
            Mock Corp Inc.
          </p>
        </div>
        {role === 'user' && (
          <button 
            onClick={() => toggleSaveJob(job)}
            className={`p-2 rounded-full transition-colors ${isSaved ? 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/50' : 'text-gray-400 hover:text-indigo-600 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
          >
            <Bookmark className={`w-6 h-6 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-full flex items-center gap-1">
          <MapPin className="w-3 h-3" /> {job.location}
        </span>
        <span className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-xs font-semibold rounded-full flex items-center gap-1">
          <Briefcase className="w-3 h-3" /> {job.type}
        </span>
      </div>

      <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 flex-grow line-clamp-3">
        {job.description}
      </p>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
        <span className="text-lg font-bold text-gray-900 dark:text-white">
          {job.salary}
        </span>
        
        {role === 'user' ? (
          <button 
            disabled={isApplied}
            onClick={() => applyForJob(job)}
            className={`px-6 py-2 rounded-xl font-medium transition-colors ${
              isApplied 
                ? 'bg-green-100 text-green-700 cursor-not-allowed flex items-center gap-2 dark:bg-green-900/40 dark:text-green-400' 
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            {isApplied ? <><CheckCircle className="w-4 h-4"/> Applied</> : 'Apply Now'}
          </button>
        ) : (
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-xl font-medium transition-colors">
              Edit
            </button>
            <button 
              onClick={() => deleteJob(job.id)}
              className="px-4 py-2 bg-red-100 hover:bg-red-200 dark:bg-red-900/40 dark:hover:bg-red-900 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-xl font-medium transition-colors"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobCard;
