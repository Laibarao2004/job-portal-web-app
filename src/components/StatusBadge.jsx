import React from 'react';

const statusConfig = {
  Applied: {
    bg: 'var(--status-applied-bg)',
    color: 'var(--status-applied-text)',
    border: 'var(--status-applied-border)',
    dot: '#3b82f6'
  },
  'Under Review': {
    bg: 'var(--status-review-bg)',
    color: 'var(--status-review-text)',
    border: 'var(--status-review-border)',
    dot: '#f59e0b'
  },
  Interview: {
    bg: 'var(--status-interview-bg)',
    color: 'var(--status-interview-text)',
    border: 'var(--status-interview-border)',
    dot: '#8b5cf6'
  },
  Accepted: {
    bg: 'var(--status-accepted-bg)',
    color: 'var(--status-accepted-text)',
    border: 'var(--status-accepted-border)',
    dot: '#10b981'
  },
  Rejected: {
    bg: 'var(--status-rejected-bg)',
    color: 'var(--status-rejected-text)',
    border: 'var(--status-rejected-border)',
    dot: '#ef4444'
  }
};

export default function StatusBadge({ status = 'Applied', size = 'medium' }) {
  const config = statusConfig[status] || statusConfig['Applied'];

  return (
    <span
      className={`status-badge status-badge--${size}`}
      style={{
        backgroundColor: config.bg,
        color: config.color,
        borderColor: config.border
      }}
    >
      <span className="status-badge-dot" style={{ backgroundColor: config.dot }} />
      {status}
    </span>
  );
}
