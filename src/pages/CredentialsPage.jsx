import React, { useState } from 'react';
import { Award, ExternalLink, FileText, ZoomIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import { credentialsData } from '../data/portfolioData';
import ImageViewer from '../components/ImageViewer';
import PageHeader from '../components/PageHeader';
import YearCard from '../components/YearCard';
import { useLanguage } from '../useLanguage';
import { groupByYear, useOpenLinkedYear } from '../yearGroups';

const credentialsByYear = groupByYear(credentialsData);

export default function CredentialsPage() {
  const { t, content, formatPeriod } = useLanguage();
  const [openCertificate, setOpenCertificate] = useState(null);
  useOpenLinkedYear();

  // A plain click opens the certificate on the page; the link to the file still
  // serves modified clicks and visitors without JavaScript.
  const viewCertificate = (event, src, title) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setOpenCertificate({ src, title });
  };

  return (
    <div className="page-content container" style={{ paddingTop: '7.5rem', minHeight: '85vh' }}>
      <PageHeader
        kicker={t('credentials.tag')}
        title={t('credentials.title')}
        accent={t('credentials.titleAccent')}
        description={t('credentials.description')}
      />

      <div className="year-cards">
        {credentialsByYear.map(({ year, items }, index) => (
          <YearCard
            key={year}
            year={year}
            icon={Award}
            count={`${items.length}${t(items.length === 1 ? 'credentials.countOne' : 'credentials.countMany')}`}
            defaultOpen={index === 0}
          >
            <ul className="year-card__list">
              {items.map((credential) => (
                <li key={credential.id} id={credential.id} className="anchor-target">
                  <div className="flex items-center gap-2 mb-3">
                    {credential.year !== year && <span className="tag">{formatPeriod(credential.year)}</span>}
                    <span className="tag">{content(credential.id, 'issuer', credential.issuer)}</span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Award size={20} style={{ color: 'var(--accent-purple)', flexShrink: 0 }} />
                    {content(credential.id, 'title', credential.title)}
                  </h3>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                    {content(credential.id, 'description', credential.description)}
                  </p>

                  {credential.scores && (
                    <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
                      {credential.scores.map(({ skill, score }) => (
                        <span key={skill} className="tag">{skill}: {score}</span>
                      ))}
                    </div>
                  )}

                  {credential.courses && (
                    <details className="credential-courses" open={!credential.previewUrl}>
                      <summary>{t('credentials.courses')} ({credential.courses.length})</summary>
                      <ul>
                        {credential.courses.map((course) => (
                          <li key={course.previewUrl}>
                            <a href={course.previewUrl} onClick={(event) => viewCertificate(event, course.previewUrl, course.title)}>
                              {course.title}
                            </a>
                            <span className="credential-courses__meta">
                              {formatPeriod(course.year)}
                              {course.verifyUrl && (
                                <a href={course.verifyUrl} target="_blank" rel="noreferrer" aria-label={`${t('credentials.verify')}: ${course.title}`}>
                                  {t('credentials.verifyCourse')} <ExternalLink size={13} aria-hidden="true" />
                                </a>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}

                  {(credential.previewUrl || credential.experienceId) && (
                    <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                      {credential.previewUrl && (
                        <a
                          className="btn-primary"
                          href={credential.fileUrl ?? credential.previewUrl}
                          onClick={(event) => viewCertificate(event, credential.previewUrl, content(credential.id, 'title', credential.title))}
                        >
                          <ZoomIn size={16} />
                          {t('credentials.certificate')}
                        </a>
                      )}
                      {credential.fileUrl && (
                        <a className="btn-secondary" href={credential.fileUrl} download>
                          <FileText size={16} />
                          {t('credentials.download')}
                        </a>
                      )}
                      {credential.verifyUrl && (
                        <a className="btn-secondary" href={credential.verifyUrl} target="_blank" rel="noreferrer">
                          <ExternalLink size={16} />
                          {t('credentials.verify')}
                        </a>
                      )}
                      {credential.experienceId && (
                        <Link className="btn-secondary" to={`/experience/#${credential.experienceId}`}>
                          {t('credentials.experience')}
                        </Link>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </YearCard>
        ))}
      </div>

      {openCertificate && (
        <ImageViewer
          src={openCertificate.src}
          alt={openCertificate.title}
          onClose={() => setOpenCertificate(null)}
        />
      )}
    </div>
  );
}
