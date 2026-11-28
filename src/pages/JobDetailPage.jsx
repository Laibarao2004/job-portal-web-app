import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import jobsData from '../data/jobs.json';
import { useApplication } from '../context/ApplicationContext';
import ApplyModal from '../components/ApplyModal';
import {
  ArrowLeftIcon,
  BuildingIcon,
  MapPinIcon,
  DollarIcon,
  CalendarIcon,
  CheckCircleIcon,
  SparklesIcon,
  BriefcaseIcon
} from '../components/Icons';

export default function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { hasApplied, applications } = useApplication();
  const [modalOpen, setModalOpen] = useState(false);

  const job = jobsData.find((j) => String(j.id) === String(id));

  if (!job) {
    return (
      <div className="not-found-page">
        <div className="not-found-card">
          <div className="not-found-badge">404 Error</div>
          <h2>Job Opportunity Not Found</h2>
          <p>
            The job listing you are trying to view might have expired, been filled, or never existed.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="btn-primary">
              <ArrowLeftIcon size={18} />
              <span>Back to Job Listings</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isApplied = hasApplied(job.id);
  const application = applications.find((a) => String(a.jobId) === String(job.id));

  // Similar jobs in the same category or type (exclude current)
  const similarJobs = jobsData
    .filter((j) => j.id !== job.id && (j.category === job.category || j.type === job.type))
    .slice(0, 3);

  // Formatted date
  const formatPostDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      const parts = dateStr.split('-');
      if (parts.length === 3) {
        const d = new Date(parts[0], parts[1] - 1, parts[2]);
        return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      }
      return dateStr;
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="job-detail-page">
      <div className="job-detail-container">
        {/* Navigation Breadcrumb / Back button */}
        <div className="detail-top-nav">
          <button
            type="button"
            className="back-btn"
            onClick={() => navigate(-1)}
          >
            <ArrowLeftIcon size={18} />
            <span>Back to listings</span>
          </button>
        </div>

        {/* Main Job Detail Card Header */}
        <div className="detail-header-card">
          <div className="detail-header-main">
            <div className="detail-avatar" aria-hidden="true">
              {job.company.substring(0, 2).toUpperCase()}
            </div>
            <div className="detail-header-text">
              <div className="detail-company-sub">
                <BuildingIcon size={16} />
                <span>{job.company}</span>
                <span className="dot-separator">&bull;</span>
                <span className="detail-category-badge">{job.category}</span>
              </div>
              <h1 className="detail-job-title">{job.title}</h1>

              <div className="detail-quick-meta">
                <div className="detail-meta-pill">
                  <MapPinIcon size={15} />
                  <span>{job.location}</span>
                </div>
                <div className="detail-meta-pill detail-meta-pill--salary">
                  <DollarIcon size={15} />
                  <span>
                    ${Number(job.salaryMin).toLocaleString()} - ${Number(job.salaryMax).toLocaleString()} <small>/month</small>
                  </span>
                </div>
                <div className="detail-meta-pill">
                  <CalendarIcon size={15} />
                  <span>Posted {formatPostDate(job.postedDate)}</span>
                </div>
              </div>

              <div className="detail-badges-row">
                <span className={`pill-badge badge-${job.type.toLowerCase().replace('-', '')}`}>
                  {job.type}
                </span>
                <span className={`pill-badge badge-${job.experienceLevel.toLowerCase()}`}>
                  {job.experienceLevel} Level
                </span>
              </div>
            </div>
          </div>

          <div className="detail-header-action">
            {isApplied ? (
              <div className="detail-applied-card">
                <div className="applied-status-badge">
                  <CheckCircleIcon size={18} className="icon-success" />
                  <span>Application Submitted</span>
                </div>
                {application && (
                  <span className="applied-date-sub">
                    Status: <strong>{application.status}</strong>
                  </span>
                )}
                <Link to="/applications" className="btn-secondary btn-sm">
                  Track in Applications
                </Link>
              </div>
            ) : (
              <button
                type="button"
                className="btn-primary btn-lg btn-apply-cta"
                onClick={() => setModalOpen(true)}
              >
                <SparklesIcon size={18} />
                <span>Apply Now</span>
              </button>
            )}
          </div>
        </div>

        {/* Content Body Layout */}
        <div className="detail-body-grid">
          <div className="detail-body-main">
            {/* Description */}
            <section className="detail-section">
              <h2 className="section-title">About the Role</h2>
              <p className="detail-description-text">{job.description}</p>
            </section>

            {/* Requirements */}
            <section className="detail-section">
              <h2 className="section-title">Key Responsibilities & Requirements</h2>
              <ul className="detail-requirements-list">
                {job.requirements.map((req, index) => (
                  <li key={index} className="requirement-item">
                    <span className="bullet-check">
                      <CheckCircleIcon size={16} />
                    </span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Skills & Technologies */}
            <section className="detail-section">
              <h2 className="section-title">Skills & Technologies</h2>
              <div className="detail-skills-wrap">
                {job.skills.map((skill, index) => (
                  <span key={index} className="detail-skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Info */}
          <aside className="detail-sidebar">
            <div className="detail-sidebar-card">
              <h3 className="sidebar-card-title">Job Overview</h3>
              <div className="sidebar-overview-list">
                <div className="overview-item">
                  <span className="overview-label">Work Type</span>
                  <span className="overview-val">{job.type}</span>
                </div>
                <div className="overview-item">
                  <span className="overview-label">Experience</span>
                  <span className="overview-val">{job.experienceLevel} Level</span>
                </div>
                <div className="overview-item">
                  <span className="overview-label">Salary Range</span>
                  <span className="overview-val font-semibold">
                    ${Number(job.salaryMin).toLocaleString()} - ${Number(job.salaryMax).toLocaleString()} /mo
                  </span>
                </div>
                <div className="overview-item">
                  <span className="overview-label">Category</span>
                  <span className="overview-val">{job.category}</span>
                </div>
                <div className="overview-item">
                  <span className="overview-label">Location</span>
                  <span className="overview-val">{job.location}</span>
                </div>
              </div>

              {!isApplied && (
                <button
                  type="button"
                  className="btn-primary btn-block mt-4"
                  onClick={() => setModalOpen(true)}
                >
                  Apply for this position
                </button>
              )}
            </div>

            {/* Company Info Box */}
            <div className="detail-sidebar-card">
              <h3 className="sidebar-card-title">About {job.company}</h3>
              <p className="sidebar-company-blurb">
                {job.company} is an industry-leading organization hiring passionate builders. Equal opportunity employer committed to diversity and continuous innovation.
              </p>
            </div>
          </aside>
        </div>

        {/* Similar Jobs Section */}
        {similarJobs.length > 0 && (
          <section className="similar-jobs-section">
            <h2 className="similar-jobs-heading">Similar Opportunities</h2>
            <div className="similar-jobs-grid">
              {similarJobs.map((simJob) => (
                <div key={simJob.id} className="similar-job-card">
                  <div className="similar-header">
                    <h4>{simJob.title}</h4>
                    <span className="similar-company">{simJob.company}</span>
                  </div>
                  <div className="similar-meta">
                    <span>{simJob.location}</span> &bull; <span>{simJob.type}</span>
                  </div>
                  <div className="similar-footer">
                    <span className="similar-salary">
                      ${Number(simJob.salaryMin).toLocaleString()}/mo
                    </span>
                    <Link to={`/jobs/${simJob.id}`} className="btn-sm btn-outline">
                      View
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Apply Modal */}
      <ApplyModal
        job={job}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
