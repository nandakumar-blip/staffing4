'use client';

import { useState, useMemo } from 'react';
import { Job } from '@/types';
import { jobs } from '@/data/jobs';
import JobCard from '@/components/JobCard';
import styles from './JobFilter.module.scss';

const CATEGORIES = ['All', 'Technology', 'Finance', 'Healthcare', 'Marketing', 'Design', 'Legal'];
const TYPES = ['All', 'Full-time', 'Remote', 'Contract', 'Hybrid', 'Part-time'];

export default function JobFilter() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('All');
  const [type, setType] = useState('All');

  const filtered = useMemo(() => {
    return jobs.filter((job: Job) => {
      const q = search.toLowerCase();
      const matchSearch =
        !search ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.description.toLowerCase().includes(q);
      const matchLocation =
        !location || job.location.toLowerCase().includes(location.toLowerCase());
      const matchCategory = category === 'All' || job.category === category;
      const matchType = type === 'All' || job.type === type;
      return matchSearch && matchLocation && matchCategory && matchType;
    });
  }, [search, location, category, type]);

  const resetFilters = () => {
    setSearch('');
    setLocation('');
    setCategory('All');
    setType('All');
  };

  const hasFilters = search || location || category !== 'All' || type !== 'All';

  return (
    <div id="search" className={styles.wrapper}>
      {/* Search bar */}
      <div className={styles.searchBar}>
        <div className={styles.searchField}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Job title, keyword, or company…"
            className={styles.searchInput}
          />
        </div>
        <div className={styles.searchField}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
          </svg>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City, state, or Remote"
            className={styles.searchInput}
          />
        </div>
      </div>

      {/* Filter chips */}
      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Category:</span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`${styles.chip} ${category === cat ? styles.chipActive : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Type:</span>
          {TYPES.map((t) => (
            <button
              key={t}
              className={`${styles.chip} ${type === t ? styles.chipActive : ''}`}
              onClick={() => setType(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Results header */}
      <div className={styles.resultsHeader}>
        <p className={styles.resultsCount}>
          <strong>{filtered.length}</strong> {filtered.length === 1 ? 'role' : 'roles'} found
        </p>
        {hasFilters && (
          <button onClick={resetFilters} className={styles.resetBtn}>
            Clear filters
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className={styles.grid}>
          {filtered.map((job, i) => (
            <JobCard key={job.id} job={job} animationDelay={i * 60} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <h3>No results found</h3>
          <p>Try adjusting your filters or search terms.</p>
          <button onClick={resetFilters} className={styles.resetBtnLg}>Clear all filters</button>
        </div>
      )}
    </div>
  );
}
