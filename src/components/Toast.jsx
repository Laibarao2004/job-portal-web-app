import React from 'react';
import { useApplication } from '../context/ApplicationContext';
import { CheckCircleIcon, AlertCircleIcon, CloseIcon } from './Icons';

export default function Toast() {
  const { toasts, removeToast } = useApplication();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container" role="region" aria-live="polite" aria-label="Notifications">
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        const isWarning = toast.type === 'warning';
        const isSuccess = toast.type === 'success';

        return (
          <div key={toast.id} className={`toast-item toast-item--${toast.type}`}>
            <div className="toast-icon">
              {isSuccess && <CheckCircleIcon size={20} className="toast-svg success" />}
              {isError && <AlertCircleIcon size={20} className="toast-svg error" />}
              {isWarning && <AlertCircleIcon size={20} className="toast-svg warning" />}
              {!isSuccess && !isError && !isWarning && <CheckCircleIcon size={20} className="toast-svg info" />}
            </div>
            <div className="toast-message">{toast.message}</div>
            <button
              type="button"
              className="toast-close"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
            >
              <CloseIcon size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
