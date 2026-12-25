import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Check, Link2, RotateCcw } from 'lucide-react';
import {
  DEFAULT_SEQUENCE,
  KINDS,
  MAX_LENGTH,
  aminoAcids,
  describePeptide,
  formatSigned,
  parseName
} from '../peptide/sequence';
import { useLanguage } from '../useLanguage';
import HelixViewer from './HelixViewer';

// "TANTHINH" reads as a valid peptide in one-letter amino-acid code.
const NAME_WORDS = ['TAN', 'THINH'];
const DEFAULT_PEPTIDE = { ...parseName(DEFAULT_SEQUENCE), name: null };

const toResidues = (sequence) => [...sequence].map((letter, index) => ({
  letter,
  position: index + 1,
  ...aminoAcids[letter]
}));

export function BrandSequence() {
  return (
    <span className="brand-sequence" aria-hidden="true">
      {NAME_WORDS.map((word) => (
        <span key={word} className="brand-word">
          {[...word].map((letter, index) => (
            <span key={index} className={`brand-residue residue--${aminoAcids[letter].kind}`}>{letter}</span>
          ))}
        </span>
      ))}
    </span>
  );
}

// An ideal alpha helix turns 100 degrees per residue. Coordinates are rounded
// so that prerendered and client markup match exactly.
function wheelPoint(index) {
  const angle = ((index * 100 - 90) * Math.PI) / 180;
  return {
    x: (130 + 96 * Math.cos(angle)).toFixed(2),
    y: (130 + 96 * Math.sin(angle)).toFixed(2)
  };
}

function HelicalWheel({ residues, label }) {
  const nodes = residues.map((residue, index) => ({ ...residue, ...wheelPoint(index) }));

  return (
    <svg className="helical-wheel" viewBox="0 0 260 260" role="img" aria-label={label}>
      <circle className="wheel-orbit" cx="130" cy="130" r="96" />
      <polyline className="wheel-bonds" points={nodes.map(({ x, y }) => `${x},${y}`).join(' ')} pathLength="1" />
      {nodes.map(({ letter, position, kind, x, y }) => (
        <g key={position} className={`wheel-node residue--${kind}`}>
          <circle cx={x} cy={y} r="15" />
          <text x={x} y={y} dy="0.35em">{letter}<tspan className="wheel-index" dy="0.35em">{position}</tspan></text>
        </g>
      ))}
      <text className="wheel-caption" x="130" y="130" dy="-0.2em">100°</text>
      <text className="wheel-caption" x="130" y="130" dy="1.2em">α-helix</text>
    </svg>
  );
}

function PeptideFacts({ sequence }) {
  const { t } = useLanguage();
  const { length, mass, charge, hydropathy } = describePeptide(sequence);
  const facts = [
    [t('peptide.length'), length],
    [t('peptide.mass'), `${mass.toFixed(1)} Da`],
    [t('peptide.charge'), formatSigned(charge)],
    [t('peptide.hydropathy'), formatSigned(hydropathy, 2)]
  ];

  return (
    <dl className="peptide-facts">
      {facts.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function PeptideForm({ peptide, onBuild, onReset }) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [error, setError] = useState(null);
  const [copyState, setCopyState] = useState('idle');
  const inputRef = useRef(null);

  const submit = (event) => {
    event.preventDefault();
    const result = parseName(name);
    setError(result.error ?? null);
    setCopyState('idle');
    if (result.error) inputRef.current.focus();
    else onBuild({ ...result, name: name.trim() });
  };

  const reset = () => {
    setName('');
    setError(null);
    setCopyState('idle');
    onReset();
    inputRef.current.focus();
  };

  // The link is only made on request, so a typed name never enters the address bar.
  const copyLink = async () => {
    const url = new URL(import.meta.env.BASE_URL, window.location.origin);
    url.searchParams.set('seq', peptide.letters);
    url.hash = 'peptide';
    try {
      await navigator.clipboard.writeText(url.href);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  };

  return (
    <form className="peptide-form" onSubmit={submit} noValidate>
      <label htmlFor="peptide-name">{t('peptide.label')}</label>
      <div className="peptide-form-row">
        <input
          ref={inputRef}
          id="peptide-name"
          className="peptide-input"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={t('peptide.placeholder')}
          maxLength={60}
          autoComplete="off"
          spellCheck="false"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'peptide-error peptide-privacy' : 'peptide-privacy'}
        />
        <button type="submit" className="btn-primary">{t('peptide.build')}</button>
        {peptide.name && (
          <>
            <button type="button" className="icon-btn helix-btn" onClick={copyLink}>
              {copyState === 'copied' ? <Check size={15} aria-hidden="true" /> : <Link2 size={15} aria-hidden="true" />}
              {t(copyState === 'copied' ? 'peptide.copied' : 'peptide.copy')}
            </button>
            <button type="button" className="icon-btn helix-btn" onClick={reset}>
              <RotateCcw size={15} aria-hidden="true" />
              {t('peptide.reset')}
            </button>
          </>
        )}
      </div>
      {error && <p id="peptide-error" className="peptide-error" role="alert">{t(`peptide.${error}`)}</p>}
      {copyState === 'failed' && <p className="peptide-error" role="alert">{t('peptide.copyFailed')}</p>}
      <p id="peptide-privacy" className="peptide-hint">{t('peptide.privacy')}</p>
    </form>
  );
}

export function SequenceFigure() {
  const { t } = useLanguage();
  const { search } = useLocation();
  const [peptide, setPeptide] = useState(DEFAULT_PEPTIDE);

  // Show the peptide from a shared link once the prerendered default has hydrated,
  // and return to the default when a visitor leaves that link.
  useEffect(() => {
    const shared = new URLSearchParams(search).get('seq');
    const result = shared ? parseName(shared) : { error: 'short' };
    // oxlint-disable-next-line react/set-state-in-effect
    setPeptide(result.error ? DEFAULT_PEPTIDE : { ...result, name: result.letters });
  }, [search]);

  const { name, letters, sequence, swaps, truncated } = peptide;
  const residues = toResidues(sequence);
  const kinds = KINDS.filter((kind) => residues.some((residue) => residue.kind === kind));
  // Up to nine per row, in rows of similar length.
  const columns = residues.length === 9 ? 9 : Math.max(8, Math.ceil(residues.length / 2));

  return (
    <figure id="peptide" className="sequence-figure panel anchor-target" aria-labelledby="sequence-caption">
      <div className="sequence-track">
        <div id="sequence-caption" aria-live="polite">
          <span className="section-kicker">{t('figure.kicker')}</span>
          <p>{name ? t('figure.captionCustom', { name }) : t('figure.caption')}</p>
        </div>

        <ol className="residue-strip" style={{ '--columns': columns }}>
          {residues.map(({ letter, code, position, kind }, index) => (
            <li
              key={position}
              className={`residue residue--${kind}${letters[index] === letter ? '' : ' is-swapped'}`}
              title={`${code} ${position} · ${t(`figure.${kind}`)}`}
            >
              <span className="residue-position">{position}</span>
              <span className="residue-letter">{letter}</span>
              <span className="residue-code">{code}</span>
            </li>
          ))}
        </ol>

        {(swaps.length > 0 || truncated) && (
          <p className="peptide-notes">
            {swaps.length > 0 && t('peptide.swapped', {
              swaps: swaps.map(({ from, to }) => `${from} → ${to} (${aminoAcids[to].code})`).join(', ')
            })}
            {truncated && ` ${t('peptide.truncated', { max: MAX_LENGTH })}`}
          </p>
        )}

        <ul className="residue-legend">
          {kinds.map((kind) => (
            <li key={kind} className={`residue--${kind}`}>
              <span className="legend-swatch" aria-hidden="true" />
              {t(`figure.${kind}`)}
              <strong>{[...new Set(residues.filter((residue) => residue.kind === kind).map((residue) => residue.letter))].join(' ')}</strong>
            </li>
          ))}
        </ul>

        <PeptideFacts sequence={sequence} />
      </div>

      <HelicalWheel key={sequence} residues={residues} label={t('figure.wheel', { sequence, count: residues.length })} />

      <PeptideForm peptide={peptide} onBuild={setPeptide} onReset={() => setPeptide(DEFAULT_PEPTIDE)} />

      <HelixViewer sequence={sequence} />
    </figure>
  );
}
