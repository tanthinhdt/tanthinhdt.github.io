import React from 'react';
import { useLanguage } from '../useLanguage';
import HelixViewer from './HelixViewer';

// "TANTHINH" reads as a valid peptide in one-letter amino-acid code.
const residueTypes = {
  T: { code: 'Thr', kind: 'polar' },
  A: { code: 'Ala', kind: 'hydrophobic' },
  N: { code: 'Asn', kind: 'polar' },
  H: { code: 'His', kind: 'basic' },
  I: { code: 'Ile', kind: 'hydrophobic' }
};

const NAME_WORDS = ['TAN', 'THINH'];

const residues = [...NAME_WORDS.join('')].map((letter, index) => ({
  letter,
  position: index + 1,
  ...residueTypes[letter]
}));

const KINDS = ['hydrophobic', 'polar', 'basic'];

export function BrandSequence() {
  return (
    <span className="brand-sequence" aria-hidden="true">
      {NAME_WORDS.map((word) => (
        <span key={word} className="brand-word">
          {[...word].map((letter, index) => (
            <span key={index} className={`brand-residue residue--${residueTypes[letter].kind}`}>{letter}</span>
          ))}
        </span>
      ))}
    </span>
  );
}

// An ideal alpha helix turns 100 degrees per residue. Coordinates are rounded
// so that prerendered and client markup match exactly.
const wheel = residues.map((residue, index) => {
  const angle = ((index * 100 - 90) * Math.PI) / 180;
  return {
    ...residue,
    x: (130 + 96 * Math.cos(angle)).toFixed(2),
    y: (130 + 96 * Math.sin(angle)).toFixed(2)
  };
});

function HelicalWheel({ label }) {
  return (
    <svg className="helical-wheel" viewBox="0 0 260 260" role="img" aria-label={label}>
      <circle className="wheel-orbit" cx="130" cy="130" r="96" />
      <polyline className="wheel-bonds" points={wheel.map(({ x, y }) => `${x},${y}`).join(' ')} pathLength="1" />
      {wheel.map(({ letter, position, kind, x, y }) => (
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

export function SequenceFigure() {
  const { t } = useLanguage();

  return (
    <figure className="sequence-figure panel" aria-labelledby="sequence-caption">
      <div className="sequence-track">
        <div id="sequence-caption">
          <span className="section-kicker">{t('figure.kicker')}</span>
          <p>{t('figure.caption')}</p>
        </div>

        <ol className="residue-strip">
          {residues.map(({ letter, code, position, kind }) => (
            <li key={position} className={`residue residue--${kind}`} title={`${code} ${position} · ${t(`figure.${kind}`)}`}>
              <span className="residue-position">{position}</span>
              <span className="residue-letter">{letter}</span>
              <span className="residue-code">{code}</span>
            </li>
          ))}
        </ol>

        <ul className="residue-legend">
          {KINDS.map((kind) => (
            <li key={kind} className={`residue--${kind}`}>
              <span className="legend-swatch" aria-hidden="true" />
              {t(`figure.${kind}`)}
              <strong>{[...new Set(residues.filter((residue) => residue.kind === kind).map((residue) => residue.letter))].join(' ')}</strong>
            </li>
          ))}
        </ul>
      </div>

      <HelicalWheel label={t('figure.wheel')} />

      <HelixViewer />
    </figure>
  );
}
