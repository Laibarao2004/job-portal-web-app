import React, { createContext, useContext, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ApplicationContext = createContext(null);

export function ApplicationProvider({ children }) {
  // Store applications in localStorage with key 'job_portal_applications'
  const [applications, setApplications] = useLocalStorage('job_portal_applications', [
    {
      id: 'app-seed-1',
      jobId: 'job-1',
      jobTitle: 'Senior Frontend Engineer',
      company: 'Vercel',
      location: 'San Francisco, CA',
      type: 'Remote',
      fullName: 'Alex Morgan',
      email: 'alex.morgan@example.com',
      phone: '+1 (555) 234-5678',
      resumeFileName: 'Alex_Morgan_Resume.pdf',
      coverLetter: 'I am excited about this role and have extensive experience leading frontend architecture.',
      appliedDate: '2026-11-26',
      status: 'Under Review'
    }
  ]);

  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success', duration = 4000) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);

    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const hasApplied = useCallback(
    (jobId) => {
      return applications.some((app) => String(app.jobId) === String(jobId));
    },
    [applications]
  );

  const applyJob = useCallback(
    (job, formData) => {
      if (hasApplied(job.id)) {
        addToast(`You have already applied for ${job.title} at ${job.company}`, 'error');
        return false;
      }

      const newApplication = {
        id: 'app-' + Date.now(),
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        location: job.location,
        type: job.type,
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        resumeFileName: formData.resumeFile ? formData.resumeFile.name : 'resume.pdf',
        coverLetter: formData.coverLetter ? formData.coverLetter.trim() : '',
        appliedDate: new Date().toISOString().split('T')[0],
        status: 'Applied'
      };

      setApplications((prev) => [newApplication, ...prev]);
      addToast(`Application successfully submitted for ${job.title}!`, 'success');
      return true;
    },
    [hasApplied, setApplications, addToast]
  );

  const updateStatus = useCallback(
    (applicationId, newStatus) => {
      setApplications((prev) =>
        prev.map((app) => (app.id === applicationId ? { ...app, status: newStatus } : app))
      );
      addToast(`Status updated to "${newStatus}"`, 'info');
    },
    [setApplications, addToast]
  );

  const withdrawApplication = useCallback(
    (applicationId) => {
      const app = applications.find((a) => a.id === applicationId);
      const title = app ? app.jobTitle : 'Application';
      setApplications((prev) => prev.filter((a) => a.id !== applicationId));
      addToast(`Application for ${title} has been withdrawn`, 'warning');
    },
    [applications, setApplications, addToast]
  );

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        appliedCount: applications.length,
        hasApplied,
        applyJob,
        updateStatus,
        withdrawApplication,
        toasts,
        addToast,
        removeToast
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}

export function useApplication() {
  const context = useContext(ApplicationContext);
  if (!context) {
    throw new Error('useApplication must be used within an ApplicationProvider');
  }
  return context;
}
