import { HELIX_RISE, HELIX_TWIST, TERMINAL_OXYGEN, residueTemplates } from '../data/residueTemplates';
import { aminoAcids } from './sequence';

// Moves a point from residue 0 to residue `index` of the ideal helix (x axis).
function screw([x, y, z], index, centre) {
  const angle = (index * HELIX_TWIST * Math.PI) / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [x + (index - centre) * HELIX_RISE, y * cos - z * sin, y * sin + z * cos];
}

function atomLine(serial, name, residue, position, [x, y, z]) {
  return [
    'ATOM  ', String(serial).padStart(5), '  ', name.padEnd(3), ' ', residue, ' A',
    String(position).padStart(4), '    ',
    ...[x, y, z].map((value) => value.toFixed(3).padStart(8)),
    '  1.00  0.00', ' '.repeat(11), name[0]
  ].join('');
}

/** PDB text for `sequence` as an idealized alpha-helix lying along the x axis. */
export function buildHelixPdb(sequence) {
  const names = [...sequence].map((letter) => aminoAcids[letter].code.toUpperCase());
  const last = names.length;
  const centre = (last - 1) / 2;

  const lines = [
    'REMARK 999 IDEALIZED ALPHA-HELIX MODEL. NOT AN EXPERIMENTAL STRUCTURE',
    'REMARK 999 AND NOT A PREDICTION. PHI -57, PSI -47 FOR EVERY RESIDUE.',
    `HELIX    1   1 ${names[0]} A    1  ${names[last - 1]} A ${String(last).padStart(4)}  1${' '.repeat(35)}${String(last).padStart(5)}`
  ];

  let serial = 0;
  [...sequence].forEach((letter, index) => {
    const atoms = Object.entries(residueTemplates[letter]);
    if (index === last - 1) atoms.push(['OXT', TERMINAL_OXYGEN]);
    for (const [name, coordinates] of atoms) {
      serial += 1;
      lines.push(atomLine(serial, name, names[index], index + 1, screw(coordinates, index, centre)));
    }
  });

  return [...lines, 'TER', 'END'].join('\n');
}

/**
 * Residue pairs joined by a backbone hydrogen bond, O(i) to N(i+4): the
 * signature of an alpha-helix. Proline has no N-H to donate, so it is skipped.
 */
export function hydrogenBonds(sequence) {
  const bonds = [];
  for (let acceptor = 1; acceptor + 4 <= sequence.length; acceptor += 1) {
    const donor = acceptor + 4;
    if (sequence[donor - 1] !== 'P') bonds.push({ acceptor, donor });
  }
  return bonds;
}
