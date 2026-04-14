/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useEffect } from 'react';
import { fetchJobs } from '../utils/api';

export const JobContext = createContext();

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [role, setRole] = useState('user'); // 'user' | 'admin'
  const [loading, setLoading] = useState(true);

  // Users who have applied - mocking admin applicants view
  const [applicants, setApplicants] = useState([
    { id: '1', name: 'John Doe', email: 'john@example.com', jobId: '1', date: new Date().toISOString() },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', jobId: '2', date: new Date().toISOString() },
  ]);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await fetchJobs();
      setJobs(data);
      setLoading(false);
    };
    loadData();
  }, []);

  const toggleRole = () => setRole(prev => (prev === 'user' ? 'admin' : 'user'));

  // Admin Actions
  const addJob = (job) => {
    const newJob = { ...job, id: Date.now().toString() };
    setJobs([newJob, ...jobs]);
  };

  const editJob = (updatedJob) => {
    setJobs(jobs.map(j => (j.id === updatedJob.id ? updatedJob : j)));
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter(j => j.id !== id));
  };

  // User Actions
  const toggleSaveJob = (job) => {
    const isSaved = savedJobs.some(j => j.id === job.id);
    if (isSaved) {
      setSavedJobs(savedJobs.filter(j => j.id !== job.id));
    } else {
      setSavedJobs([...savedJobs, job]);
    }
  };

  const applyForJob = (job) => {
    if (!appliedJobs.some(j => j.id === job.id)) {
      setAppliedJobs([...appliedJobs, job]);
      // Mock tracking the applicant
      setApplicants([...applicants, {
        id: Date.now().toString(),
        name: 'Current User', 
        email: 'user@example.com', 
        jobId: job.id, 
        date: new Date().toISOString()
      }]);
    }
  };

  return (
    <JobContext.Provider value={{
      jobs, loading, role, toggleRole,
      savedJobs, appliedJobs, toggleSaveJob, applyForJob,
      addJob, editJob, deleteJob, applicants
    }}>
      {children}
    </JobContext.Provider>
  );
};
