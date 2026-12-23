import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Trophy } from 'lucide-react';
import { awardsData } from '../data/portfolioData';
import PageHeader from '../components/PageHeader';
import { useLanguage } from '../useLanguage';

export default function AwardsPage() {
  const { t, content, formatPeriod } = useLanguage();
  return (
    <div className="page-content container" style={{ paddingTop: '7.5rem', minHeight: '85vh' }}>
      <PageHeader
        kicker={t('awards.tag')}
        title={t('awards.title')}
        accent={t('awards.titleAccent')}
        description={t('awards.description')}
      />

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.75rem' }}>
        {awardsData.map((award) => (
          <motion.div 
            key={award.id} 
            id={award.id}
            className="panel" 
            style={{ padding: '1.5rem' }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="award-card-layout" style={{ display: 'grid', gridTemplateColumns: award.imageUrl ? 'minmax(0, 1fr) minmax(180px, 260px)' : '1fr', gap: '1.5rem', alignItems: 'center' }}>
              <div>
                <div className="flex items-center gap-2 mb-3" style={{ flexWrap: 'wrap' }}>
                  <span className="tag">
                    {formatPeriod(award.year)}
                  </span>
                  <span className="tag tag--plain">{content(award.id, 'organization', award.organization)}</span>
                </div>

                <h2 style={{ fontSize: '1.3rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <Trophy size={20} style={{ color: 'var(--accent-purple)', flexShrink: 0, marginTop: '0.15rem' }} />
                  <span>{content(award.id, 'title', award.title)}</span>
                </h2>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  {content(award.id, 'description', award.description)}
                </p>

                {award.sourceUrl && (
                  <a
                    className="btn-secondary"
                    href={award.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ marginTop: '1.25rem' }}
                  >
                    <ExternalLink size={16} />
                    {t('awards.source')}
                  </a>
                )}
              </div>

              {award.imageUrl && (
                <div style={{ padding: '0.5rem', borderRadius: '14px', background: 'var(--surface)', border: '1px solid var(--border)' }}>
                  <img
                    src={award.imageUrl}
                    alt={content(award.id, 'title', award.title)}
                    width="1280"
                    height="960"
                    loading="lazy"
                    decoding="async"
                    style={{ display: 'block', width: '100%', height: '150px', objectFit: 'cover', borderRadius: '9px' }}
                  />
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
