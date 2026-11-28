import React from 'react';
import { Link } from 'react-router-dom';
import { useApplication } from '../context/ApplicationContext';
import { MapPinIcon, DollarIcon, BuildingIcon, CheckIcon, CalendarIcon } from './Icons';

export default function JobCard({ job }) {
  const { hasApplied } = useApplication();
  const applied = hasApplied(job.id);

  // Format salary
  const formattedMin = Number(job.salaryMin).toLocaleString();
  const formattedMax = Number(job.salaryMax).toLocaleString();

  // Type badge color class
  const typeClass =
    job.type === 'Remote'
      ? 'badge-remote'
      : job.type === 'Hybrid'
      ? 'badge-hybrid'
      : 'badge-onsite';

  // Experience level badge color
  const expClass =
    job.experienceLevel === 'Senior'
      ? 'badge-senior'
      : job.experienceLevel === 'Mid'
      ? 'badge-mid'
      : 'badge-entry';

  // Format posted date
  const formatPostDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      const parts = dateStr.split('-');
      if (parts.length === 3) {
        const d = new Date(parts[0], parts[1] - 1, parts[2]);
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      }
      return dateStr;
    } catch {
      return dateStr;
    }
  };

  return (
    <article className={`job-card ${applied ? 'job-card--applied' : ''}`}>
      <div className="job-card-header">
        <div className="job-card-company-wrap">
          <div className="company-avatar" aria-hidden="true">
            {job.company.substring(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="job-card-company">
              <BuildingIcon size={14} className="icon-inline" />
              <span>{job.company}</span>
            </div>
            <h3 className="job-card-title">
              <Link to={`/jobs/${job.id}`} className="job-card-title-link">
                {job.title}
              </Link>
            </h3>
          </div>
        </div>

        {applied && (
          <span className="applied-pill" title="You have already applied for this role">
            <CheckIcon size={13} />
            <span>Applied</span>
          </span>
        )}
      </div>

      <div className="job-card-meta">
        <div className="meta-item">
          <MapPinIcon size={14} className="icon-inline" />
          <span>{job.location}</span>
        </div>
        <div className="meta-item">
          <DollarIcon size={14} className="icon-inline" />
          <span className="salary-text">${formattedMin} - ${formattedMax} <small>/mo</small></span>
        </div>
      </div>

      <div className="job-card-badges">
        <span className={`pill-badge ${typeClass}`}>{job.type}</span>
        <span className={`pill-badge ${expClass}`}>{job.experienceLevel}</span>
        <span className="pill-badge badge-category">{job.category}</span>
      </div>

      <p className="job-card-description">
        {job.description.length > 125
          ? `${job.description.substring(0, 125)}...`
          : job.description}
      </p>

      {job.skills && job.skills.length > 0 && (
        <div className="job-card-skills" aria-label="Required skills">
          {job.skills.slice(0, 4).map((skill, index) => (
            <span key={index} className="skill-chip">
              {skill}
            </span>
          ))}
          {job.skills.length > 4 && (
            <span className="skill-chip skill-chip--more">
              +{job.skills.length - 4}
            </span>
          )}
        </div>
      )}

      <div className="job-card-footer">
        <div className="posted-date">
          <CalendarIcon size={13} className="icon-inline" />
          <span>{formatPostDate(job.postedDate)}</span>
        </div>
        <Link to={`/jobs/${job.id}`} className="btn-view-details">
          View Details
        </Link>
      </div>
    </article>
  );
}
