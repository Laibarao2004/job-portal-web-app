import React from 'react';
import JobCard from './JobCard';
import { BriefcaseIcon } from './Icons';

export default function JobList({ jobs, totalCount, onResetFilters, sortBy, onSortChange }) {
  if (jobs.length === 0) {
    return (
      <div className="empty-job-state" role="status">
        <div className="empty-state-illustration">
          <div className="empty-state-circle">
            <BriefcaseIcon size={44} className="empty-state-icon" />
          </div>
        </div>
        <h3 className="empty-state-heading">No matching jobs found</h3>
        <p className="empty-state-subtext">
          We couldn't find any opportunities matching your current search criteria or filter combinations.
        </p>
        <button
          type="button"
          className="btn-primary empty-reset-btn"
          onClick={onResetFilters}
        >
          Reset All Filters
        </button>
      </div>
    );
  }

  return (
    <div className="job-list-section">
      <div className="job-list-header">
        <div className="job-count-text">
          Showing <strong>{jobs.length}</strong> of <strong>{totalCount}</strong> open {totalCount === 1 ? 'position' : 'positions'}
        </div>
        <div className="job-sort-wrapper">
          <label htmlFor="sort-select" className="sort-label">Sort by:</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="sort-dropdown"
          >
            <option value="newest">Newest First</option>
            <option value="salary-high">Salary: High to Low</option>
            <option value="salary-low">Salary: Low to High</option>
            <option value="title-asc">Title: A to Z</option>
          </select>
        </div>
      </div>

      <div className="job-cards-grid" role="list">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}
