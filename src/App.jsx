import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ApplicationProvider } from './context/ApplicationContext';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import JobDetailPage from './pages/JobDetailPage';
import ApplicationsPage from './pages/ApplicationsPage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

export default function App() {
  return (
    <ApplicationProvider>
      <BrowserRouter>
        <div className="app-layout">
          <Navbar />
          <div className="app-main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/jobs/:id" element={<JobDetailPage />} />
              <Route path="/applications" element={<ApplicationsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
          <footer className="portal-footer">
            <div className="portal-footer-container">
              <div className="footer-brand-info">
                <span className="footer-brand-title">NextCareer</span>
                <p className="footer-tagline">
                  Connecting passionate professionals with impactful opportunities worldwide.
                </p>
              </div>
              <div className="footer-links">
                <span className="footer-copy">&copy; {new Date().getFullYear()} NextCareer Portal. All rights reserved.</span>
              </div>
            </div>
          </footer>
          <Toast />
        </div>
      </BrowserRouter>
    </ApplicationProvider>
  );
}
