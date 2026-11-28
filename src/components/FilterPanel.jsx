import React, { useState } from 'react';
import { FilterIcon, CloseIcon, SlidersIcon } from './Icons';

export default function FilterPanel({
  workTypes,
  selectedWorkTypes,
  onWorkTypeChange,
  experienceLevels,
  selectedExperienceLevels,
  onExperienceLevelChange,
  minSalary,
  maxSalary,
  salaryFilter,
  onSalaryChange,
  onResetFilters,
  hasActiveFilters,
  counts,
  totalJobsCount,
  filteredJobsCount
}) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Calculate active filter count
  const activeCount =
    selectedWorkTypes.length +
    selectedExperienceLevels.length +
    (salaryFilter > minSalary ? 1 : 0);

  const filterContent = (
    <div className="filter-panel-inner">
      <div className="filter-panel-header">
        <div className="filter-header-title">
          <SlidersIcon size={18} />
          <h3>Filters</h3>
          {activeCount > 0 && <span className="active-filter-badge">{activeCount}</span>}
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            className="filter-reset-btn"
            onClick={onResetFilters}
            title="Reset all filters"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Work Type Facet */}
      <fieldset className="filter-group">
        <legend className="filter-group-title">Work Type</legend>
        <div className="filter-options-list">
          {workTypes.map((type) => {
            const isChecked = selectedWorkTypes.includes(type);
            const count = counts.workTypes[type] || 0;
            return (
              <label key={type} className={`filter-checkbox-label ${isChecked ? 'filter-checked' : ''}`}>
                <input
                  type="checkbox"
                  value={type}
                  checked={isChecked}
                  onChange={() => onWorkTypeChange(type)}
                  className="filter-checkbox-input"
                />
                <span className="custom-checkbox" />
                <span className="filter-label-text">{type}</span>
                <span className="filter-count-badge">({count})</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Experience Level Facet */}
      <fieldset className="filter-group">
        <legend className="filter-group-title">Experience Level</legend>
        <div className="filter-options-list">
          {experienceLevels.map((level) => {
            const isChecked = selectedExperienceLevels.includes(level);
            const count = counts.experienceLevels[level] || 0;
            return (
              <label key={level} className={`filter-checkbox-label ${isChecked ? 'filter-checked' : ''}`}>
                <input
                  type="checkbox"
                  value={level}
                  checked={isChecked}
                  onChange={() => onExperienceLevelChange(level)}
                  className="filter-checkbox-input"
                />
                <span className="custom-checkbox" />
                <span className="filter-label-text">{level}</span>
                <span className="filter-count-badge">({count})</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Salary Range Filter */}
      <div className="filter-group">
        <div className="filter-group-title">
          <span>Minimum Monthly Salary</span>
          <span className="salary-display-value">${Number(salaryFilter).toLocaleString()}</span>
        </div>
        <div className="salary-slider-wrap">
          <input
            type="range"
            min={minSalary}
            max={maxSalary}
            step={500}
            value={salaryFilter}
            onChange={(e) => onSalaryChange(Number(e.target.value))}
            className="salary-range-slider"
            aria-label="Filter by minimum monthly salary"
          />
          <div className="salary-slider-labels">
            <span>${Number(minSalary).toLocaleString()}</span>
            <span>${Number(maxSalary).toLocaleString()}</span>
          </div>
        </div>
        <div className="salary-quick-inputs">
          {[3000, 6000, 9000, 12000].map((preset) => (
            <button
              key={preset}
              type="button"
              className={`preset-btn ${salaryFilter === preset ? 'preset-btn--active' : ''}`}
              onClick={() => onSalaryChange(preset)}
            >
              ${preset / 1000}k+
            </button>
          ))}
        </div>
      </div>

      {/* Filter summary footer */}
      <div className="filter-summary-box">
        <span>Showing <strong>{filteredJobsCount}</strong> of {totalJobsCount} jobs</span>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="mobile-filter-trigger-wrap">
        <button
          type="button"
          className="mobile-filter-toggle-btn"
          onClick={() => setMobileDrawerOpen(true)}
          aria-expanded={mobileDrawerOpen}
        >
          <FilterIcon size={18} />
          <span>Filters</span>
          {activeCount > 0 && <span className="mobile-filter-count">{activeCount}</span>}
        </button>
        {hasActiveFilters && (
          <button
            type="button"
            className="mobile-clear-btn"
            onClick={onResetFilters}
          >
            Clear all
          </button>
        )}
      </div>

      {/* Desktop Sidebar */}
      <aside className="filter-sidebar-desktop" aria-label="Job filters">
        {filterContent}
      </aside>

      {/* Mobile Modal Drawer */}
      {mobileDrawerOpen && (
        <div className="mobile-filter-modal-backdrop" onClick={() => setMobileDrawerOpen(false)}>
          <div
            className="mobile-filter-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Filter listings"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-drawer-header">
              <h3>Filter Jobs</h3>
              <button
                type="button"
                className="modal-close-icon-btn"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close filters"
              >
                <CloseIcon size={20} />
              </button>
            </div>
            <div className="mobile-drawer-body">
              {filterContent}
            </div>
            <div className="mobile-drawer-footer">
              <button
                type="button"
                className="btn-apply-filters"
                onClick={() => setMobileDrawerOpen(false)}
              >
                Show {filteredJobsCount} {filteredJobsCount === 1 ? 'Job' : 'Jobs'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
