import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, Search, Copy, Check, FileCode, FileText, Tag, Quote } from 'lucide-react';
import { GithubIcon } from '../components/Icons';
import { publicationsData } from '../data/portfolioData';
import PageHeader from '../components/PageHeader';
import YearCard from '../components/YearCard';
import { useLanguage } from '../useLanguage';
import { groupByYear, useOpenLinkedYear } from '../yearGroups';

export default function PublicationsPage() {
  const { t, content } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [copyError, setCopyError] = useState(false);
  const [expandedBibtex, setExpandedBibtex] = useState({});
  const isFiltering = activeFilter !== 'all' || searchQuery !== '';
  useOpenLinkedYear();

  const handleCopyBibtex = async (id, bibtex) => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopyError(false);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopyError(true);
    }
  };

  const toggleBibtex = (id) => {
    setExpandedBibtex(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredPubs = publicationsData.filter(pub => {
    const matchesFilter = 
      activeFilter === 'all' ||
      pub.category === activeFilter;

    const query = searchQuery.toLowerCase();
    const matchesSearch = 
      content(pub.id, 'title', pub.title).toLowerCase().includes(query) ||
      pub.venue.toLowerCase().includes(query) ||
      pub.year.includes(query) ||
      content(pub.id, 'keywords', pub.keywords).some(k => k.toLowerCase().includes(query)) ||
      pub.authors.some(a => a.name.toLowerCase().includes(query));

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="page-content container" style={{ paddingTop: '7.5rem', minHeight: '85vh' }}>
      {/* Page Header */}
      <PageHeader
        kicker={t('publications.tag')}
        title={t('publications.title')}
        accent={t('publications.titleAccent')}
        description={t('publications.description')}
      />

      {/* Filter and Search Bar */}
      <div className="panel mb-6" style={{ padding: '1.25rem 1.5rem' }}>
        <div className="flex items-center" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          {/* Filter Pills */}
          <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
            <button 
              type="button"
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
              aria-pressed={activeFilter === 'all'}
            >
              {t('publications.all')} ({publicationsData.length})
            </button>
            <button 
              type="button"
              className={`filter-btn ${activeFilter === 'conference' ? 'active' : ''}`}
              onClick={() => setActiveFilter('conference')}
              aria-pressed={activeFilter === 'conference'}
            >
              {t('publications.conferences')}
            </button>
            <button 
              type="button"
              className={`filter-btn ${activeFilter === 'journal' ? 'active' : ''}`}
              onClick={() => setActiveFilter('journal')}
              aria-pressed={activeFilter === 'journal'}
            >
              {t('publications.journals')}
            </button>
          </div>

          {/* Search Box */}
          <div className="search-box-wrapper" style={{ position: 'relative', minWidth: '260px' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              aria-label={t('publications.search')}
              placeholder={t('publications.search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
      </div>

      {/* Publications List */}
      <div className="year-cards">
        {filteredPubs.length === 0 ? (
          <div className="panel" style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ color: 'var(--text-secondary)' }}>{t('publications.empty')}</p>
          </div>
        ) : (
          groupByYear(filteredPubs).map(({ year, items }) => (
            <YearCard
              // Remount when filtering starts or stops, so matches are never left in a closed card.
              key={`${year}-${isFiltering}`}
              year={year}
              icon={BookOpen}
              count={`${items.length}${t(items.length === 1 ? 'publications.countOne' : 'publications.countMany')}`}
              defaultOpen
            >
              <ul className="year-card__list">
                {items.map((pub) => (
                  <li key={pub.id} id={pub.id} className="anchor-target">
                  <div className="flex items-center gap-2 mb-3" style={{ flexWrap: 'wrap' }}>
                    <span className="tag">
                      {pub.category === 'conference' ? t('publications.conference') : t('publications.journal')}
                    </span>
                    <span className="tag tag--plain">
                      DOI: {pub.doi}
                    </span>
                    {pub.citationCount > 0 && (
                      <span className="citation-badge">
                        <Quote size={13} />
                        {pub.citationCount} {pub.citationCount === 1 ? t('publications.citation') : t('publications.citations')}
                      </span>
                    )}
                    {pub.journalQuartile && (
                      <span className="quartile-badge">
                        {t('publications.quartile')} {pub.journalQuartile}
                      </span>
                    )}
                  </div>

                  <h3 style={{ fontSize: '1.25rem', lineHeight: 1.35, marginBottom: '0.75rem' }}>
                    <a href={pub.link} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-primary)' }}>
                      {content(pub.id, 'title', pub.title)}
                    </a>
                  </h3>

                  {/* Bold Author List */}
                  <div className="text-sm mb-2" style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                    {pub.authors.map((author, i) => (
                      <React.Fragment key={i}>
                        {author.highlight ? (
                          <strong style={{ color: 'var(--text-primary)', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '3px', textDecorationColor: 'var(--accent-primary)' }}>
                            {author.name}
                          </strong>
                        ) : (
                          <span>{author.name}</span>
                        )}
                        {i < pub.authors.length - 1 && ', '}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Venue */}
                  <div className="mb-3" style={{ color: 'var(--accent-primary)', fontWeight: 600, fontSize: '0.95rem' }}>
                    {pub.venue}
                  </div>
                  {pub.journalQuartile && (
                    <p className="citation-note">
                      {pub.journalRankSource} · {pub.journalRankYear} {pub.journalQuartile} · {t('publications.checked')} {pub.journalRankChecked}
                    </p>
                  )}

                  {/* Abstract */}
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', marginBottom: '1.25rem', lineHeight: 1.6 }}>
                    {content(pub.id, 'abstract', pub.abstract)}
                  </p>

                  {/* Keywords */}
                  <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
                    {content(pub.id, 'keywords', pub.keywords).map((kw, i) => (
                      <span key={i} className="alias-chip" style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem' }}>
                        <Tag size={11} style={{ marginRight: 3, opacity: 0.7 }} />
                        {kw}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 items-center" style={{ flexWrap: 'wrap', borderTop: '1px solid var(--border)', paddingTop: '1.25rem' }}>
                    <a 
                      href={pub.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-primary" 
                      style={{ padding: '0.6rem 1.25rem', fontSize: '0.875rem' }}
                    >
                      {t('publications.read')} <ExternalLink size={15} />
                    </a>

                    {pub.certificateUrl && (
                      <a
                        href={pub.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                        style={{ padding: '0.6rem 1.25rem', fontSize: '0.875rem' }}
                      >
                        {t('publications.certificate')} <ExternalLink size={15} />
                      </a>
                    )}

                    {pub.posterUrl && (
                      <a
                        href={pub.posterUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                        style={{ padding: '0.6rem 1.25rem', fontSize: '0.875rem' }}
                      >
                        {t('publications.poster')} <FileText size={15} aria-hidden="true" />
                      </a>
                    )}

                    {pub.sourceCodeUrl && (
                      <a
                        href={pub.sourceCodeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                        style={{ padding: '0.6rem 1.25rem', fontSize: '0.875rem' }}
                      >
                        {t('publications.sourceCode')} <span aria-hidden="true"><GithubIcon size={15} /></span>
                      </a>
                    )}

                    {pub.datasetUrl && (
                      <a
                        href={pub.datasetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                        style={{ padding: '0.6rem 1.25rem', fontSize: '0.875rem' }}
                      >
                        {t('publications.dataset')}
                        <img
                          src={pub.datasetIconUrl}
                          width="18"
                          height="18"
                          alt=""
                          aria-hidden="true"
                        />
                      </a>
                    )}

                    <button 
                      type="button"
                      onClick={() => handleCopyBibtex(pub.id, pub.bibtex)}
                      className="icon-btn" 
                      style={{ width: 'auto', padding: '0.6rem 1rem', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 500 }}
                      title={t('publications.copy')}
                    >
                      {copiedId === pub.id ? (
                        <>
                          <Check size={16} style={{ color: 'var(--success)' }} />
                          <span style={{ color: 'var(--success)' }}>{t('publications.copied')}</span>
                        </>
                      ) : (
                        <>
                          <Copy size={16} />
                          <span>{t('publications.copy')}</span>
                        </>
                      )}
                    </button>

                    <button 
                      type="button"
                      onClick={() => toggleBibtex(pub.id)}
                      className="icon-btn" 
                      style={{ width: 'auto', padding: '0.6rem 1rem', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 500 }}
                      aria-expanded={Boolean(expandedBibtex[pub.id])}
                      aria-controls={`bibtex-${pub.id}`}
                    >
                      <FileCode size={16} />
                      <span>{expandedBibtex[pub.id] ? t('publications.hide') : t('publications.show')}</span>
                    </button>
                  </div>

                  {/* Expandable BibTeX preview */}
                  {expandedBibtex[pub.id] && (
                    <motion.div 
                      id={`bibtex-${pub.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4"
                      style={{ 
                        background: 'var(--surface-muted)', 
                        border: '1px solid var(--border)', 
                        borderRadius: '12px', 
                        padding: '1rem', 
                        fontFamily: 'monospace', 
                        fontSize: '0.825rem',
                        overflowX: 'auto',
                        whiteSpace: 'pre-wrap'
                      }}
                    >
                      {pub.bibtex}
                    </motion.div>
                  )}
                  </li>
                ))}
              </ul>
            </YearCard>
          ))
        )}
      </div>
      <div className="sr-only" aria-live="polite">
        {copyError ? t('publications.copyFailed') : copiedId ? t('publications.copied') : ''}
      </div>
    </div>
  );
}
