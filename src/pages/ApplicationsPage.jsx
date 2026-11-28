import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApplication } from '../context/ApplicationContext';
import StatusBadge from '../components/StatusBadge';
import {
  BriefcaseIcon,
  TrashIcon,
  ExternalLinkIcon,
  FileIcon,
  CheckCircleIcon,
  CalendarIcon,
  BuildingIcon,
  SparklesIcon
} from '../components/Icons';

export default function ApplicationsPage() {
  const { applications, updateStatus, withdrawApplication } = useApplication();
  const [confirmWithdrawId, setConfirmWithdrawId] = useState(null);

  const statusOptions = ['Applied', 'Under Review', 'Interview', 'Accepted', 'Rejected'];

  // Metrics
  const total = applications.length;
  const underReviewCount = applications.filter((a) => a.status === 'Under Review').length;
  const interviewCount = applications.filter((a) => a.status === 'Interview').length;
  const acceptedCount = applications.filter((a) => a.status === 'Accepted').length;

  const handleWithdraw = (id) => {
    withdrawApplication(id);
    setConfirmWithdrawId(null);
  };

  return (
    <div className="applications-page">
      <div className="applications-container">
        {/* Header Banner */}
        <div className="applications-header">
          <div>
            <div className="applications-subtitle">
              <SparklesIcon size={16} />
              <span>Real-Time Status Dashboard</span>
            </div>
            <h1 className="applications-title">My Job Applications</h1>
            <p className="applications-desc">
              Track the progress of your submitted resumes, update interview stages, and manage active candidacies.
            </p>
          </div>
          <Link to="/" className="btn-primary">
            <BriefcaseIcon size={18} />
            <span>Browse More Jobs</span>
          </Link>
        </div>

        {/* Stats Metrics Cards */}
        {total > 0 && (
          <div className="app-stats-grid">
            <div className="stat-card">
              <div className="stat-label">Total Applied</div>
              <div className="stat-value">{total}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Under Review</div>
              <div className="stat-value stat-value--warning">{underReviewCount}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Interviews</div>
              <div className="stat-value stat-value--purple">{interviewCount}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Offers / Accepted</div>
              <div className="stat-value stat-value--success">{acceptedCount}</div>
            </div>
          </div>
        )}

        {/* Main Content: Table or Empty State */}
        {total === 0 ? (
          <div className="empty-applications-card">
            <div className="empty-apps-icon-wrap">
              <BriefcaseIcon size={48} className="empty-apps-icon" />
            </div>
            <h2>No Applications Yet</h2>
            <p>
              You haven't submitted any job applications yet. Browse through dozens of exciting opportunities and submit your resume to start tracking.
            </p>
            <Link to="/" className="btn-primary btn-lg mt-4">
              Explore Open Positions
            </Link>
          </div>
        ) : (
          <div className="applications-table-wrapper">
            <table className="applications-table" aria-label="Job applications">
              <thead>
                <tr>
                  <th scope="col">Job & Company</th>
                  <th scope="col">Applied Date</th>
                  <th scope="col">Resume File</th>
                  <th scope="col">Current Status</th>
                  <th scope="col">Simulate Status</th>
                  <th scope="col" className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id} className="app-table-row">
                    {/* Job & Company */}
                    <td>
                      <div className="table-job-info">
                        <Link to={`/jobs/${app.jobId}`} className="table-job-title">
                          {app.jobTitle}
                        </Link>
                        <div className="table-company-meta">
                          <BuildingIcon size={13} className="icon-inline" />
                          <span>{app.company}</span>
                          <span className="dot-sep">&bull;</span>
                          <span className="table-job-type">{app.type}</span>
                        </div>
                      </div>
                    </td>

                    {/* Applied Date */}
                    <td>
                      <div className="table-date-cell">
                        <CalendarIcon size={14} className="icon-inline" />
                        <span>{app.appliedDate}</span>
                      </div>
                    </td>

                    {/* Resume File */}
                    <td>
                      <div className="table-resume-cell" title={app.resumeFileName}>
                        <FileIcon size={15} className="icon-inline" />
                        <span className="resume-name-truncate">{app.resumeFileName}</span>
                      </div>
                    </td>

                    {/* Current Status Badge */}
                    <td>
                      <StatusBadge status={app.status} />
                    </td>

                    {/* Simulate Status Update Dropdown */}
                    <td>
                      <div className="status-simulate-control">
                        <label htmlFor={`status-select-${app.id}`} className="sr-only">
                          Simulate status update for {app.jobTitle}
                        </label>
                        <select
                          id={`status-select-${app.id}`}
                          value={app.status}
                          onChange={(e) => updateStatus(app.id, e.target.value)}
                          className="status-select-dropdown"
                          title="Simulate updating status"
                        >
                          {statusOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>

                    {/* Actions: View & Withdraw */}
                    <td className="text-right">
                      <div className="table-actions-cell">
                        <Link
                          to={`/jobs/${app.jobId}`}
                          className="btn-icon-action"
                          title="View job details"
                          aria-label={`View details for ${app.jobTitle}`}
                        >
                          <ExternalLinkIcon size={16} />
                        </Link>
                        <button
                          type="button"
                          className="btn-icon-action btn-icon-danger"
                          onClick={() => setConfirmWithdrawId(app.id)}
                          title="Withdraw application"
                          aria-label={`Withdraw application for ${app.jobTitle}`}
                        >
                          <TrashIcon size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile Cards View (displayed on small screens via CSS) */}
            <div className="mobile-apps-list">
              {applications.map((app) => (
                <div key={app.id} className="mobile-app-card">
                  <div className="mobile-app-card-header">
                    <div>
                      <Link to={`/jobs/${app.jobId}`} className="mobile-app-title">
                        {app.jobTitle}
                      </Link>
                      <div className="mobile-app-company">
                        {app.company} &bull; {app.location}
                      </div>
                    </div>
                    <StatusBadge status={app.status} size="small" />
                  </div>

                  <div className="mobile-app-card-details">
                    <div className="mobile-detail-row">
                      <span>Applied:</span>
                      <strong>{app.appliedDate}</strong>
                    </div>
                    <div className="mobile-detail-row">
                      <span>Resume:</span>
                      <span className="mobile-resume-name">{app.resumeFileName}</span>
                    </div>
                  </div>

                  <div className="mobile-app-card-actions">
                    <div className="mobile-status-simulate">
                      <label htmlFor={`m-status-${app.id}`} className="mobile-select-label">
                        Update Status:
                      </label>
                      <select
                        id={`m-status-${app.id}`}
                        value={app.status}
                        onChange={(e) => updateStatus(app.id, e.target.value)}
                        className="status-select-dropdown"
                      >
                        {statusOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mobile-buttons-row">
                      <Link to={`/jobs/${app.jobId}`} className="btn-secondary btn-sm">
                        View Job
                      </Link>
                      <button
                        type="button"
                        className="btn-danger btn-sm"
                        onClick={() => setConfirmWithdrawId(app.id)}
                      >
                        Withdraw
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Confirmation Modal for Withdrawing */}
      {confirmWithdrawId && (
        <div
          className="modal-backdrop"
          onClick={() => setConfirmWithdrawId(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-container modal-container--sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Withdraw Application</h3>
            </div>
            <div className="modal-body-padding">
              <p>
                Are you sure you want to withdraw this application? This will permanently remove your candidacy record from your tracker.
              </p>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setConfirmWithdrawId(null)}
              >
                Keep Application
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={() => handleWithdraw(confirmWithdrawId)}
              >
                Yes, Withdraw
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
