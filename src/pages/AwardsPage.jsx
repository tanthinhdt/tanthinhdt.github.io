import React, { useState } from 'react';
import { ExternalLink, Trophy, ZoomIn } from 'lucide-react';
import { awardsData } from '../data/portfolioData';
import ImageViewer from '../components/ImageViewer';
import PageHeader from '../components/PageHeader';
import YearCard from '../components/YearCard';
import { useLanguage } from '../useLanguage';
import { groupByYear, useOpenLinkedYear } from '../yearGroups';

const awardsByYear = groupByYear(awardsData);

export default function AwardsPage() {
  const { t, content, formatPeriod } = useLanguage();
  const [openAward, setOpenAward] = useState(null);
  useOpenLinkedYear();

  return (
    <div className="page-content container" style={{ paddingTop: '7.5rem', minHeight: '85vh' }}>
      <PageHeader
        kicker={t('awards.tag')}
        title={t('awards.title')}
        accent={t('awards.titleAccent')}
        description={t('awards.description')}
      />

      <div className="year-cards">
        {awardsByYear.map(({ year, items }, index) => (
          <YearCard
            key={year}
            year={year}
            icon={Trophy}
            count={`${items.length}${t(items.length === 1 ? 'awards.countOne' : 'awards.countMany')}`}
            defaultOpen={index === 0}
          >

            <ul className="year-card__list award-list">
              {items.map((award) => (
                <li key={award.id} id={award.id} className="anchor-target">
                  <div>
                    <h3>{content(award.id, 'title', award.title)}</h3>
                    <div className="award-list__tags">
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
          </YearCard>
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
