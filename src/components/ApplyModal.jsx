import React, { useState, useEffect, useRef } from 'react';
import { useApplication } from '../context/ApplicationContext';
import { CloseIcon, UploadIcon, FileIcon, CheckCircleIcon, AlertCircleIcon, BriefcaseIcon } from './Icons';

export default function ApplyModal({ job, isOpen, onClose }) {
  const { applyJob, hasApplied } = useApplication();
  const firstInputRef = useRef(null);
  const modalRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    coverLetter: ''
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const isAlreadyApplied = job ? hasApplied(job.id) : false;

  // Handle ESC key press and body scrolling lock
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      // Auto-focus first input
      setTimeout(() => {
        firstInputRef.current?.focus();
      }, 50);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !job) return null;

  const validateFile = (file) => {
    if (!file) return 'Please upload your resume';
    
    // Check file type: PDF, DOC, DOCX
    const allowedExtensions = ['pdf', 'doc', 'docx'];
    const extension = file.name.split('.').pop().toLowerCase();
    const allowedMime = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (!allowedExtensions.includes(extension) && !allowedMime.includes(file.type)) {
      return 'Invalid file format. Only PDF, DOC, or DOCX files are allowed.';
    }

    // Check size <= 2MB (2 * 1024 * 1024 bytes)
    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
      return `File size is ${sizeMB} MB. Maximum allowed size is 2 MB.`;
    }

    return null;
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const fileErr = validateFile(file);
      if (fileErr) {
        setErrors((prev) => ({ ...prev, resume: fileErr }));
        setResumeFile(null);
      } else {
        setErrors((prev) => ({ ...prev, resume: undefined }));
        setResumeFile(file);
      }
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const fileErr = validateFile(file);
      if (fileErr) {
        setErrors((prev) => ({ ...prev, resume: fileErr }));
        setResumeFile(null);
      } else {
        setErrors((prev) => ({ ...prev, resume: undefined }));
        setResumeFile(file);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name (minimum 2 letters)';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address';
    }

    // Phone validation
    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      newErrors.phone = 'Please provide a valid phone number (7-15 digits)';
    }

    // Resume check
    const fileError = validateFile(resumeFile);
    if (fileError) {
      newErrors.resume = fileError;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isAlreadyApplied) return;

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate quick submission delay for realism
    setTimeout(() => {
      const success = applyJob(job, {
        ...formData,
        resumeFile
      });

      setIsSubmitting(false);

      if (success) {
        // Reset form state and close
        setFormData({ fullName: '', email: '', phone: '', coverLetter: '' });
        setResumeFile(null);
        setErrors({});
        onClose();
      }
    }, 400);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="modal-container"
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-header-info">
            <span className="modal-subtitle">Application for</span>
            <h2 id="modal-title" className="modal-title">
              {job.title}
            </h2>
            <div className="modal-company-tag">
              <BriefcaseIcon size={14} className="icon-inline" />
              <span>{job.company} &bull; {job.location} ({job.type})</span>
            </div>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close application dialog"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        {isAlreadyApplied ? (
          <div className="modal-already-applied">
            <CheckCircleIcon size={40} className="icon-success" />
            <h3>Already Applied</h3>
            <p>You have already submitted an application for this position.</p>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="fullName" className="form-label">
                Full Name <span className="required-star">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                ref={firstInputRef}
                className={`form-input ${errors.fullName ? 'form-input--error' : ''}`}
                placeholder="Jane Doe"
                value={formData.fullName}
                onChange={handleChange}
                aria-required="true"
                aria-invalid={!!errors.fullName}
              />
              {errors.fullName && <p className="form-error-msg">{errors.fullName}</p>}
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email Address <span className="required-star">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                  placeholder="jane.doe@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-required="true"
                  aria-invalid={!!errors.email}
                />
                {errors.email && <p className="form-error-msg">{errors.email}</p>}
              </div>

              <div className="form-group">
                <label htmlFor="phone" className="form-label">
                  Phone Number <span className="required-star">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={handleChange}
                  aria-required="true"
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && <p className="form-error-msg">{errors.phone}</p>}
              </div>
            </div>

            {/* Resume File Upload Field */}
            <div className="form-group">
              <label className="form-label">
                Resume / CV <span className="required-star">*</span>
                <span className="label-helper-text">(PDF, DOC, DOCX up to 2MB)</span>
              </label>

              {!resumeFile ? (
                <div
                  className={`file-dropzone ${dragActive ? 'file-dropzone--active' : ''} ${
                    errors.resume ? 'file-dropzone--error' : ''
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <UploadIcon size={32} className="dropzone-icon" />
                  <p className="dropzone-text">
                    <strong>Click to upload</strong> or drag and drop your file here
                  </p>
                  <p className="dropzone-format">Accepted formats: .pdf, .doc, .docx (Max: 2MB)</p>
                  <input
                    id="resume-file-input"
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleFileChange}
                    className="file-input-hidden"
                  />
                  <label htmlFor="resume-file-input" className="file-browse-btn">
                    Choose File
                  </label>
                </div>
              ) : (
                <div className="file-preview-card">
                  <div className="file-preview-left">
                    <FileIcon size={24} className="file-preview-icon" />
                    <div>
                      <p className="file-name">{resumeFile.name}</p>
                      <p className="file-size">{(resumeFile.size / 1024).toFixed(1)} KB</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-remove-file"
                    onClick={() => setResumeFile(null)}
                    aria-label="Remove uploaded resume"
                  >
                    <CloseIcon size={16} />
                  </button>
                </div>
              )}
              {errors.resume && <p className="form-error-msg">{errors.resume}</p>}
            </div>

            {/* Cover Letter */}
            <div className="form-group">
              <label htmlFor="coverLetter" className="form-label">
                Cover Letter <span className="label-helper-text">(Optional)</span>
              </label>
              <textarea
                id="coverLetter"
                name="coverLetter"
                rows={4}
                className="form-textarea"
                placeholder="Share why you're a great fit for this position, relevant achievements, or a personal note..."
                value={formData.coverLetter}
                onChange={handleChange}
              />
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
