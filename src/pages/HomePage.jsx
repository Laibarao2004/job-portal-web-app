import React, { useState, useMemo } from 'react';
import jobsData from '../data/jobs.json';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import JobList from '../components/JobList';
import { useDebounce } from '../hooks/useDebounce';
import { SparklesIcon, BriefcaseIcon } from '../components/Icons';

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 200);

  const [selectedWorkTypes, setSelectedWorkTypes] = useState([]);
  const [selectedExperienceLevels, setSelectedExperienceLevels] = useState([]);
  
  // Salary bounds based on dataset
  const minPossibleSalary = 3000;
  const maxPossibleSalary = 20000;
  const [salaryFilter, setSalaryFilter] = useState(minPossibleSalary);

  const [sortBy, setSortBy] = useState('newest');

  const workTypesList = ['Remote', 'Hybrid', 'On-site'];
  const experienceLevelsList = ['Entry', 'Mid', 'Senior'];

  // Toggle work type checkbox
  const handleWorkTypeChange = (type) => {
    setSelectedWorkTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  // Toggle experience level checkbox
  const handleExperienceLevelChange = (level) => {
    setSelectedExperienceLevels((prev) =>
      prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]
    );
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedWorkTypes([]);
    setSelectedExperienceLevels([]);
    setSalaryFilter(minPossibleSalary);
    setSortBy('newest');
  };

  const hasActiveFilters =
    searchTerm.trim() !== '' ||
    selectedWorkTypes.length > 0 ||
    selectedExperienceLevels.length > 0 ||
    salaryFilter > minPossibleSalary;

  // Filter jobs based on search & filters
  const filteredJobs = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();

    return jobsData.filter((job) => {
      // 1. Search filter: title, company, or skills
      if (q) {
        const titleMatch = job.title.toLowerCase().includes(q);
        const companyMatch = job.company.toLowerCase().includes(q);
        const skillsMatch = job.skills.some((skill) =>
          skill.toLowerCase().includes(q)
        );
        const categoryMatch = job.category.toLowerCase().includes(q);
        if (!titleMatch && !companyMatch && !skillsMatch && !categoryMatch) {
          return false;
        }
      }

      // 2. Work type filter
      if (selectedWorkTypes.length > 0 && !selectedWorkTypes.includes(job.type)) {
        return false;
      }

      // 3. Experience level filter
      if (
        selectedExperienceLevels.length > 0 &&
        !selectedExperienceLevels.includes(job.experienceLevel)
      ) {
        return false;
      }

      // 4. Salary filter (job maximum salary meets or exceeds selected minimum requirement)
      if (job.salaryMax < salaryFilter) {
        return false;
      }

      return true;
    });
  }, [debouncedSearch, selectedWorkTypes, selectedExperienceLevels, salaryFilter]);

  // Sort filtered jobs
  const sortedJobs = useMemo(() => {
    const jobsCopy = [...filteredJobs];
    switch (sortBy) {
      case 'salary-high':
        return jobsCopy.sort((a, b) => b.salaryMax - a.salaryMax);
      case 'salary-low':
        return jobsCopy.sort((a, b) => a.salaryMin - b.salaryMin);
      case 'title-asc':
        return jobsCopy.sort((a, b) => a.title.localeCompare(b.title));
      case 'newest':
      default:
        return jobsCopy.sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate));
    }
  }, [filteredJobs, sortBy]);

  // Compute counts for filter options
  const filterCounts = useMemo(() => {
    const counts = {
      workTypes: { Remote: 0, Hybrid: 0, 'On-site': 0 },
      experienceLevels: { Entry: 0, Mid: 0, Senior: 0 }
    };

    jobsData.forEach((job) => {
      if (counts.workTypes[job.type] !== undefined) {
        counts.workTypes[job.type]++;
      }
      if (counts.experienceLevels[job.experienceLevel] !== undefined) {
        counts.experienceLevels[job.experienceLevel]++;
      }
    });

    return counts;
  }, []);

  return (
    <div className="home-page-container">
      {/* Hero Section */}
      <section className="hero-banner">
        <div className="hero-content">
          <div className="hero-pill">
            <SparklesIcon size={16} />
            <span>Over 20+ High Growth Tech Opportunities</span>
          </div>
          <h1 className="hero-title">
            Discover Your Next <span className="hero-title-highlight">Dream Tech Role</span>
          </h1>
          <p className="hero-subtitle">
            Explore verified high-impact opportunities from top engineering teams, startups, and tech leaders worldwide.
          </p>

          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onClear={() => setSearchTerm('')}
            onQuickTagClick={(tag) => setSearchTerm(tag)}
          />
        </div>
      </section>

      {/* Main Content Area: Sidebar Filters + Job Results */}
      <section className="main-content-layout">
        <FilterPanel
          workTypes={workTypesList}
          selectedWorkTypes={selectedWorkTypes}
          onWorkTypeChange={handleWorkTypeChange}
          experienceLevels={experienceLevelsList}
          selectedExperienceLevels={selectedExperienceLevels}
          onExperienceLevelChange={handleExperienceLevelChange}
          minSalary={minPossibleSalary}
          maxSalary={maxPossibleSalary}
          salaryFilter={salaryFilter}
          onSalaryChange={setSalaryFilter}
          onResetFilters={handleResetFilters}
          hasActiveFilters={hasActiveFilters}
          counts={filterCounts}
          totalJobsCount={jobsData.length}
          filteredJobsCount={sortedJobs.length}
        />

        <main className="job-content-area">
          <JobList
            jobs={sortedJobs}
            totalCount={jobsData.length}
            onResetFilters={handleResetFilters}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </main>
      </section>
    </div>
  );
}
