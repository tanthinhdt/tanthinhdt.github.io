import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ExternalLink, Trophy, ZoomIn } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { awardsData } from '../data/portfolioData';
import ImageViewer from '../components/ImageViewer';
import PageHeader from '../components/PageHeader';
import { useLanguage } from '../useLanguage';

// Awards are listed newest first, so each year's awards sit next to each other.
const awardsByYear = awardsData.reduce((groups, award) => {
  const year = award.year.slice(-4);
  const current = groups.at(-1);
  if (current?.year === year) current.awards.push(award);
  else groups.push({ year, awards: [award] });
  return groups;
}, []);

export default function AwardsPage() {
  const { t, content, formatPeriod } = useLanguage();
  const { hash } = useLocation();
  const [openAward, setOpenAward] = useState(null);

  // An award in a collapsed year cannot be scrolled to until that year is open,
  // which is after the browser and ScrollToTop have already tried.
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    const year = target?.closest('details');
    if (!year || year.open) return;
    year.open = true;
    target.scrollIntoView({ block: 'start' });
  }, [hash]);

  return (
    <div className="page-content container" style={{ paddingTop: '7.5rem', minHeight: '85vh' }}>
      <PageHeader
        kicker={t('awards.tag')}
        title={t('awards.title')}
        accent={t('awards.titleAccent')}
        description={t('awards.description')}
      />

      <div className="award-years">
        {awardsByYear.map(({ year, awards }, index) => (
          <motion.details
            key={year}
            className="panel award-year"
            open={index === 0}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <summary>
              <h2>
                <Trophy size={20} aria-hidden="true" />
                {year}
              </h2>
              <span className="award-year__count">
                {awards.length}{t(awards.length === 1 ? 'awards.countOne' : 'awards.countMany')}
              </span>
              <ChevronDown className="award-year__chevron" size={20} aria-hidden="true" />
            </summary>

            <ul>
              {awards.map((award) => (
                <li key={award.id} id={award.id} className="anchor-target">
                  <div>
                    <h3>{content(award.id, 'title', award.title)}</h3>
                    <div className="award-year__tags">
                      {award.year !== year && <span className="tag">{formatPeriod(award.year)}</span>}
                      <span className="tag tag--plain">{content(award.id, 'organization', award.organization)}</span>
                    </div>
                    <p>{content(award.id, 'description', award.description)}</p>
                    {award.sourceUrl && (
                      <a className="text-link" href={award.sourceUrl} target="_blank" rel="noreferrer">
                        {t('awards.source')} <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  {award.imageUrl && (
                    <button
                      type="button"
                      className="award-photo"
                      onClick={() => setOpenAward(award)}
                      aria-haspopup="dialog"
                      aria-label={`${t('imageViewer.open')}: ${content(award.id, 'title', award.title)}`}
                    >
                      <img
                        src={award.imageUrl}
                        alt={content(award.id, 'title', award.title)}
                        width="1280"
                        height="960"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="award-photo__hint" aria-hidden="true"><ZoomIn size={14} /></span>
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </motion.details>
        ))}
      </div>

      {openAward && (
        <ImageViewer
          src={openAward.fullImageUrl ?? openAward.imageUrl}
          alt={content(openAward.id, 'title', openAward.title)}
          onClose={() => setOpenAward(null)}
        />
      )}
    </div>
  );
}
