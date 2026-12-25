import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  ChevronRight,
  Dna,
  Microscope,
  ExternalLink,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Quote
} from 'lucide-react';
import { SequenceFigure } from '../components/Peptide';
import ResearchVisual from '../components/ResearchVisual';
import VisitorMap, { hasVisitorData } from '../components/VisitorMap';
import { GithubIcon, LinkedinIcon, OrcidIcon } from '../components/Icons';
import {
  awardsData,
  educationData,
  experienceData,
  profileData,
  publicationsData,
  updatesData
} from '../data/portfolioData';
import { useLanguage } from '../useLanguage';

const projectVisuals = {
  'mapr-2025': 'audio-visual',
  'procs-2024': 'patches'
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function HomePage() {
  const { t, content, formatPeriod } = useLanguage();
  const featuredProjects = publicationsData.filter((publication) => publication.isHighlight);

  return (
    <div className="page-content">
      <motion.section
        className="section hero-section"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="container hero-wrapper">
          <div className="hero-copy">
            <motion.div variants={itemVariants} className="hero-eyebrow">
              <span className="status-dot" aria-hidden="true" />
              {t('home.currentStatus')}
            </motion.div>

            <motion.h1 variants={itemVariants}>
              {t('home.greeting')} <span className="text-gradient">{profileData.name}</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="hero-positioning">
              {t('home.positioning')}
            </motion.p>

            <motion.p variants={itemVariants} className="hero-summary">
              {t('home.profileBio')}
            </motion.p>

            <motion.div variants={itemVariants} className="name-alias-badges">
              <div className="alias-chip"><span>{t('home.englishName')}</span> <strong>{profileData.englishName}</strong></div>
              <div className="alias-chip"><span>{t('home.koreanName')}</span> <strong>{profileData.koreanName}</strong></div>
              <div className="alias-chip">
                <MapPin size={13} aria-hidden="true" />
                <span>{t('home.from')}</span> <strong>{t('countries.Vietnam')}</strong>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="hero-actions">
              <a href="#selected-work" className="btn-primary">
                {t('home.viewSelectedWork')} <ArrowRight size={17} />
              </a>
              <a href={`mailto:${profileData.affiliationEmail}`} className="btn-secondary">
                <Mail size={17} /> {t('home.contactMe')}
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="hero-socials" aria-label={t('home.profiles')}>
              <a href={profileData.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                <GithubIcon size={20} />
              </a>
              <a href={profileData.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                <LinkedinIcon size={20} />
              </a>
              <a href={profileData.orcid} target="_blank" rel="noreferrer" className="icon-btn" aria-label="ORCID">
                <OrcidIcon size={20} />
              </a>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="portrait-card">
            <div className="portrait-image-wrapper">
              <img
                src="/portrait.webp"
                width="655"
                height="823"
                alt={`${profileData.name} (${profileData.englishName} / ${profileData.koreanName})`}
                className="portrait-img"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="portrait-badge">
              <Microscope size={14} aria-hidden="true" />
              <span>{t('home.profileTitle')}</span>
            </div>
          </motion.div>
        </div>

        <motion.div variants={itemVariants} className="container">
          <SequenceFigure />
        </motion.div>
      </motion.section>

      <motion.section
        className="section updates-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={containerVariants}
      >
        <div className="container">
          <motion.div variants={itemVariants} className="section-heading-row updates-heading">
            <div>
              <span className="section-kicker">{t('home.updatesKicker')}</span>
              <h2 className="section-title">{t('home.updates')}</h2>
              <p className="section-intro">{t('home.updatesIntro')}</p>
            </div>
          </motion.div>

          <div className="updates-grid">
            {updatesData.map((update) => {
              const contentBlock = (
                <motion.article variants={itemVariants} className="panel update-card">
                  <time dateTime={update.dateTime}>{formatPeriod(update.date)}</time>
                  <h3>{content(update.id, 'title', update.title)}</h3>
                  <p>{content(update.id, 'description', update.description)}</p>
                  <span className="update-action">
                    {update.external ? t('home.visitLab') : t('home.readUpdate')}
                    <ExternalLink size={14} aria-hidden="true" />
                  </span>
                </motion.article>
              );

              return update.external ? (
                <a key={update.id} href={update.url} target="_blank" rel="noopener noreferrer" className="update-link-card">
                  {contentBlock}
                </a>
              ) : (
                <Link key={update.id} to={update.url} className="update-link-card">
                  {contentBlock}
                </Link>
              );
            })}
          </div>
        </div>
      </motion.section>

      <motion.section
        id="selected-work"
        className="section selected-work-section anchor-target"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={containerVariants}
      >
        <div className="container">
          <motion.div variants={itemVariants} className="section-heading-row">
            <div>
              <span className="section-kicker">{t('home.selectedWorkKicker')}</span>
              <h2 className="section-title">
                <Dna size={28} aria-hidden="true" />
                {t('home.selectedWork')}
              </h2>
              <p className="section-intro">{t('home.selectedWorkIntro')}</p>
            </div>
            <Link to="/publications/" className="text-link">
              {t('home.viewAllPublications')} <ArrowRight size={16} />
            </Link>
          </motion.div>

          <div className="research-grid">
            {featuredProjects.map((publication, index) => {
              return (
                <motion.article key={publication.id} variants={itemVariants} className="research-card panel">
                  <ResearchVisual
                    variant={projectVisuals[publication.id]}
                    number={String(index + 1).padStart(2, '0')}
                  />

                  <div className="research-card-content">
                    <div className="research-meta">
                      <span className="tag">{publication.year}</span>
                      <span className="tag">{publication.category === 'conference' ? t('home.conference') : t('home.journal')}</span>
                      {publication.citationCount > 0 && (
                        <span className="citation-badge">
                          <Quote size={13} aria-hidden="true" />
                          {publication.citationCount} {publication.citationCount === 1 ? t('home.citation') : t('home.citations')}
                        </span>
                      )}
                    </div>

                    <h3>{content(publication.id, 'title', publication.title)}</h3>
                    <p>{content(publication.id, 'abstract', publication.abstract)}</p>

                    <div className="research-keywords" aria-label={t('home.methods')}>
                      {content(publication.id, 'keywords', publication.keywords).slice(0, 4).map((keyword) => (
                        <span key={keyword}>{keyword}</span>
                      ))}
                    </div>

                    <div className="research-links">
                      <a href={publication.link} target="_blank" rel="noopener noreferrer" className="btn-primary">
                        {t('home.viewPaper')} <ExternalLink size={15} />
                      </a>
                      <span className="doi-label">DOI {publication.doi}</span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={containerVariants}
      >
        <div className="container overview-grid">
          <div>
            <div className="overview-heading">
              <motion.h2 variants={itemVariants} className="section-title">
                <Briefcase size={26} aria-hidden="true" /> {t('home.experience')}
              </motion.h2>
              <Link to="/experience/" className="text-link">{t('home.details')} <ChevronRight size={16} /></Link>
            </div>

            <div className="overview-list">
              {experienceData.slice(0, 2).map((experience) => (
                <Link key={experience.id} to={`/experience/#${experience.id}`} className="overview-link-card">
                  <motion.div variants={itemVariants} className="panel">
                    <span className="tag">{formatPeriod(experience.period)}</span>
                    <h3>{content(experience.id, 'role', experience.role)}</h3>
                    <div className="card-organization">{experience.organization}</div>
                    <p>{content(experience.id, 'description', experience.description)}</p>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="overview-heading">
              <motion.h2 variants={itemVariants} className="section-title">
                <Award size={26} aria-hidden="true" /> {t('home.awards')}
              </motion.h2>
              <Link to="/awards/" className="text-link">{t('home.details')} <ChevronRight size={16} /></Link>
            </div>

            {awardsData.slice(0, 1).map((award) => (
              <Link key={award.id} to={`/awards/#${award.id}`} className="overview-link-card">
                <motion.div variants={itemVariants} className="panel award-preview-card">
                  <div>
                    <span className="tag">{formatPeriod(award.year)}</span>
                    <h3>{content(award.id, 'title', award.title)}</h3>
                    <div className="card-organization">
                      {content(award.id, 'organization', award.organization)}
                    </div>
                    <p>{content(award.id, 'description', award.description)}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="section education-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={containerVariants}
      >
        <div className="container">
          <motion.h2 variants={itemVariants} className="section-title">
            <GraduationCap size={28} aria-hidden="true" /> {t('home.education')}
          </motion.h2>

          <div className="education-grid">
            {educationData.map((education) => (
              <motion.article key={education.id} variants={itemVariants} className="panel education-card">
                {education.logo && (
                  <div className="institution-logo-badge">
                    <img
                      src={education.logo}
                      alt=""
                      width="68"
                      height="68"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}
                <div>
                  <span className="tag">{formatPeriod(education.period)}</span>
                  <h3>{content(education.id, 'degree', education.degree)}</h3>
                  <div className="card-organization">{content(education.id, 'institution', education.institution)}</div>
                  {education.lab && (
                    <a className="education-lab-link" href={education.labUrl} target="_blank" rel="noopener noreferrer">
                      <span>{t('home.researchLab')}: {education.lab}</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                  <p>{content(education.id, 'details', education.details)}</p>
                  {education.grade && <strong className="education-grade">{t('home.grade')} {content(education.id, 'grade', education.grade)}</strong>}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      {hasVisitorData && (
        <section className="section visitors-section">
          <div className="container">
            <div className="visitor-heading">
              <h2 className="section-title">
                <Globe size={28} aria-hidden="true" /> {t('home.visitors')}
              </h2>
              <p className="section-intro">{t('visitorMap.intro')}</p>
            </div>
            <VisitorMap />
          </div>
        </section>
      )}

      <section className="section contact-section">
        <div className="container">
          <div className="contact-panel">
            <span className="section-kicker">{t('home.contactKicker')}</span>
            <h2>{t('home.contactTitle')}</h2>
            <p>{t('home.contactDescription')}</p>
            <a href={`mailto:${profileData.affiliationEmail}`} className="btn-primary">
              <Mail size={17} /> {t('home.contactMe')}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
