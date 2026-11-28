import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon, BriefcaseIcon } from '../components/Icons';

export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      <div className="not-found-card">
        <div className="not-found-icon-wrap">
          <BriefcaseIcon size={44} />
        </div>
        <div className="not-found-badge">404</div>
        <h1 className="not-found-title">Page Not Found</h1>
        <p className="not-found-text">
          Oops! The page you are looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn-primary">
          <ArrowLeftIcon size={18} />
          <span>Return to Job Board</span>
        </Link>
      </div>
    </div>
  );
}
