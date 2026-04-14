import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { JobContext } from '../context/JobContext';
import { Search, Briefcase, Building, Users } from 'lucide-react';

const Home = () => {
  const { jobs } = useContext(JobContext);

  return (
    <div className="flex-1 flex flex-col pt-16 pb-24">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-8">
          Find your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">dream job</span> <br className="hidden md:block"/> today.
        </h1>
        <p className="max-w-2xl mx-auto text-xl text-gray-600 dark:text-gray-400 mb-10">
          Discover thousands of job opportunities with all the top companies in the industry. Your future awaits.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/jobs" className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-indigo-500/30 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
            <Search className="w-5 h-5"/> Browse {jobs.length || 100}+ Jobs
          </Link>
          <Link to="/login" className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-bold rounded-2xl shadow-lg hover:shadow-xl border border-gray-100 dark:border-gray-700 transition-all flex items-center justify-center gap-2">
            Post a Job
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-5xl mx-auto px-4 mt-24 w-full grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300">
          <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/50 rounded-2xl flex items-center justify-center mb-6 text-indigo-600 dark:text-indigo-400">
            <Briefcase className="w-8 h-8"/>
          </div>
          <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">{jobs.length > 0 ? jobs.length : '10K+'}</h3>
          <p className="text-gray-500 dark:text-gray-400">Active Jobs</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300">
          <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/50 rounded-2xl flex items-center justify-center mb-6 text-purple-600 dark:text-purple-400">
            <Building className="w-8 h-8"/>
          </div>
          <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">500+</h3>
          <p className="text-gray-500 dark:text-gray-400">Companies</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300">
          <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/50 rounded-2xl flex items-center justify-center mb-6 text-pink-600 dark:text-pink-400">
            <Users className="w-8 h-8"/>
          </div>
          <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">2M+</h3>
          <p className="text-gray-500 dark:text-gray-400">Candidates</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
