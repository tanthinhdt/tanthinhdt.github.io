// Turns a name into a peptide sequence and computes a few simple properties.

export const DEFAULT_SEQUENCE = 'TANTHINH';
export const MIN_LENGTH = 2;
// At about 100 degrees per residue, helical-wheel positions repeat after 18.
export const MAX_LENGTH = 18;

export const KINDS = ['hydrophobic', 'polar', 'basic', 'acidic', 'special'];

// mass: average residue mass in Da. hydropathy: Kyte-Doolittle scale.
export const aminoAcids = {
  A: { code: 'Ala', kind: 'hydrophobic', mass: 71.0779, hydropathy: 1.8 },
  C: { code: 'Cys', kind: 'polar', mass: 103.1429, hydropathy: 2.5 },
  D: { code: 'Asp', kind: 'acidic', mass: 115.0874, hydropathy: -3.5 },
  E: { code: 'Glu', kind: 'acidic', mass: 129.114, hydropathy: -3.5 },
  F: { code: 'Phe', kind: 'hydrophobic', mass: 147.1739, hydropathy: 2.8 },
  G: { code: 'Gly', kind: 'special', mass: 57.0513, hydropathy: -0.4 },
  H: { code: 'His', kind: 'basic', mass: 137.1393, hydropathy: -3.2 },
  I: { code: 'Ile', kind: 'hydrophobic', mass: 113.1576, hydropathy: 4.5 },
  K: { code: 'Lys', kind: 'basic', mass: 128.1723, hydropathy: -3.9 },
  L: { code: 'Leu', kind: 'hydrophobic', mass: 113.1576, hydropathy: 3.8 },
  M: { code: 'Met', kind: 'hydrophobic', mass: 131.1961, hydropathy: 1.9 },
  N: { code: 'Asn', kind: 'polar', mass: 114.1026, hydropathy: -3.5 },
  P: { code: 'Pro', kind: 'special', mass: 97.1152, hydropathy: -1.6 },
  Q: { code: 'Gln', kind: 'polar', mass: 128.1292, hydropathy: -3.5 },
  R: { code: 'Arg', kind: 'basic', mass: 156.1857, hydropathy: -4.5 },
  S: { code: 'Ser', kind: 'polar', mass: 87.0773, hydropathy: -0.8 },
  T: { code: 'Thr', kind: 'polar', mass: 101.1039, hydropathy: -0.7 },
  V: { code: 'Val', kind: 'hydrophobic', mass: 99.1311, hydropathy: 4.2 },
  W: { code: 'Trp', kind: 'hydrophobic', mass: 186.2099, hydropathy: -0.9 },
  Y: { code: 'Tyr', kind: 'polar', mass: 163.1733, hydropathy: -1.3 }
};

// The six letters outside the standard 20, each swapped for its closest
// standard residue: B (Asx), J (Leu/Ile) and Z (Glx) are ambiguity codes,
// O (pyrrolysine) derives from lysine, U (selenocysteine) is a cysteine
// analogue, and X (unknown) becomes alanine.
const SUBSTITUTES = { B: 'N', J: 'L', O: 'K', U: 'C', X: 'A', Z: 'Q' };

// Latin letters that Unicode does not split into a base letter and an accent.
const UNDECOMPOSED = { Đ: 'D', Ð: 'D', Ø: 'O', Ł: 'L', Æ: 'AE', Œ: 'OE', Þ: 'TH', ẞ: 'SS', ı: 'I' };

export function toLatinLetters(name) {
  return name
    .toUpperCase()
    .replace(/[ĐÐØŁÆŒÞẞı]/g, (letter) => UNDECOMPOSED[letter])
    .normalize('NFD')
    .replace(/[^A-Z]/g, '');
}

// Letters of another script, such as Hangul, that cannot be read as residues.
function hasOtherScript(name) {
  return /(?!\p{Script=Latin})\p{L}/u.test(name);
}

/**
 * Returns `{ error }` ('script' or 'short'), or the peptide for a name:
 * `letters` is what was typed, `sequence` is the same with substitutes applied.
 */
export function parseName(name) {
  if (hasOtherScript(name)) return { error: 'script' };
  const all = toLatinLetters(name);
  if (all.length < MIN_LENGTH) return { error: 'short' };

  const letters = all.slice(0, MAX_LENGTH);
  const swaps = [...new Set(letters)]
    .filter((letter) => SUBSTITUTES[letter])
    .map((from) => ({ from, to: SUBSTITUTES[from] }));

  return {
    letters,
    sequence: [...letters].map((letter) => SUBSTITUTES[letter] ?? letter).join(''),
    swaps,
    truncated: all.length > MAX_LENGTH
  };
}

const WATER_MASS = 18.0153;
// Side-chain and terminal pKa values from EMBOSS.
const POSITIVE_PKA = { K: 10.8, R: 12.5, H: 6.5 };
const NEGATIVE_PKA = { D: 3.9, E: 4.1, C: 8.5, Y: 10.1 };
const N_TERMINUS_PKA = 8.6;
const C_TERMINUS_PKA = 3.6;

export function describePeptide(sequence, pH = 7) {
  const positive = (pKa) => 1 / (1 + 10 ** (pH - pKa));
  const negative = (pKa) => -1 / (1 + 10 ** (pKa - pH));

  let mass = WATER_MASS;
  let hydropathy = 0;
  let charge = positive(N_TERMINUS_PKA) + negative(C_TERMINUS_PKA);
  for (const letter of sequence) {
    mass += aminoAcids[letter].mass;
    hydropathy += aminoAcids[letter].hydropathy;
    if (POSITIVE_PKA[letter]) charge += positive(POSITIVE_PKA[letter]);
    if (NEGATIVE_PKA[letter]) charge += negative(NEGATIVE_PKA[letter]);
  }

  return { length: sequence.length, mass, charge, hydropathy: hydropathy / sequence.length };
}

// "+0.1", "0.0" or "−1.9", never "-0.0".
export function formatSigned(value, digits = 1) {
  const rounded = Number(value.toFixed(digits));
  const sign = rounded > 0 ? '+' : rounded < 0 ? '−' : '';
  return sign + Math.abs(rounded).toFixed(digits);
}
