import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Tags } from 'lucide-react';
import { buildHelixPdb, hydrogenBonds } from '../peptide/helix';
import { aminoAcids } from '../peptide/sequence';
import { useLanguage } from '../useLanguage';

function readPalette() {
  const css = getComputedStyle(document.documentElement);
  const read = (name) => css.getPropertyValue(name).trim();
  return {
    hydrophobic: read('--residue-hydrophobic'),
    polar: read('--residue-polar'),
    basic: read('--residue-basic'),
    acidic: read('--residue-acidic'),
    special: read('--residue-special'),
    text: read('--text-primary'),
    muted: read('--text-muted'),
    surface: read('--surface')
  };
}

// Draws the model in the current theme colours. Safe to call repeatedly.
function drawScene(viewer, { sequence, labels, width }) {
  const palette = readPalette();
  const residues = [...sequence].map((letter, index) => ({ resi: index + 1, letter, kind: aminoAcids[letter].kind }));

  viewer.removeAllLabels();
  viewer.removeAllShapes();
  viewer.setStyle({}, {});

  for (const { resi, kind } of residues) {
    viewer.setStyle(
      { resi },
      {
        cartoon: { color: palette[kind], thickness: 0.3, arrows: false },
        stick: { color: palette[kind], radius: 0.15 }
      }
    );
  }

  for (const bond of hydrogenBonds(sequence)) {
    const [donor] = viewer.selectedAtoms({ resi: bond.donor, atom: 'N' });
    const [acceptor] = viewer.selectedAtoms({ resi: bond.acceptor, atom: 'O' });
    if (!donor || !acceptor) continue;
    viewer.addLine({
      start: { x: acceptor.x, y: acceptor.y, z: acceptor.z },
      end: { x: donor.x, y: donor.y, z: donor.z },
      dashed: true,
      dashLength: 0.25,
      gapLength: 0.2,
      color: palette.muted
    });
  }

  if (labels) {
    // Smaller text keeps long names readable on narrow screens.
    const fontSize = Math.max(9, Math.min(13, (0.6 * width) / residues.length));
    for (const { resi, letter } of residues) {
      viewer.addLabel(`${letter}${resi}`, {
        position: viewer.selectedAtoms({ resi, atom: 'CA' })[0],
        fontColor: palette.text,
        fontSize,
        backgroundColor: palette.surface,
        backgroundOpacity: 0.85,
        borderThickness: 0,
        inFront: true,
        alignment: 'center',
        showBackground: true
      });
    }
  }

  viewer.render();
}

// Turns the helix side-on and fits it to the frame. Its axis is the x axis, so
// the height allows for every side chain swinging round as the model spins.
function resetCamera(viewer, frame) {
  viewer.zoomTo();
  const atoms = viewer.selectedAtoms({});
  const xs = atoms.map(({ x }) => x);
  const left = Math.min(...xs);
  const right = Math.max(...xs);
  const radius = Math.max(...atoms.map(({ y, z }) => Math.hypot(y, z)));

  // A view is [x, y, z, zoom, then a rotation quaternion].
  const [, , , zoom] = viewer.getView();
  viewer.setView([-(left + right) / 2, 0, 0, zoom, 0, 0, 0, 1]);

  const centre = (left + right) / 2;
  const [start, end] = viewer.modelToScreen([{ x: centre, y: 0, z: 0 }, { x: centre + 1, y: 0, z: 0 }]);
  const pixelsPerAngstrom = Math.abs(end.x - start.x);
  const fit = Math.min(frame.clientWidth / (right - left), frame.clientHeight / (2 * radius));
  viewer.zoom((0.8 * fit) / pixelsPerAngstrom);
}

export default function HelixViewer({ sequence }) {
  const { t } = useLanguage();
  const frameRef = useRef(null);
  const canvasRef = useRef(null);
  const viewerRef = useRef(null);
  const [status, setStatus] = useState('idle');
  const [labels, setLabels] = useState(true);
  const [spinning, setSpinning] = useState(false);
  const [themeTick, setThemeTick] = useState(0);

  // Load 3Dmol (a large chunk) only when the viewer is about to scroll into view.
  useEffect(() => {
    const frame = frameRef.current;
    const canvasHost = canvasRef.current;
    let cancelled = false;

    const load = async () => {
      setStatus('loading');
      try {
        const $3Dmol = await import('3dmol');
        if (cancelled) return;
        const viewer = $3Dmol.createViewer(canvasHost, { backgroundAlpha: 0, antialias: true });
        viewerRef.current = viewer;
        // Spin by default, unless the visitor asks their system to reduce motion.
        setSpinning(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        setStatus('ready');
      } catch {
        if (!cancelled) setStatus('error');
      }
    };

    // Let the page scroll normally over the viewer: the wheel and one-finger
    // drags never reach 3Dmol. Mouse drag rotates; two fingers pinch to zoom.
    const keepPageScroll = (event) => {
      if (event.type === 'wheel' || (event.touches && event.touches.length < 2)) {
        event.stopPropagation();
      }
    };
    const guarded = ['wheel', 'touchstart', 'touchmove'];
    guarded.forEach((name) => frame.addEventListener(name, keepPageScroll, { capture: true, passive: true }));

    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          load();
        }
      }, { rootMargin: '150px' });
      observer.observe(frame);
    } else {
      load();
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      guarded.forEach((name) => frame.removeEventListener(name, keepPageScroll, { capture: true }));
      viewerRef.current?.clear();
      viewerRef.current = null;
      canvasHost.replaceChildren();
    };
  }, []);

  // Keep the canvas sized to its box and recoloured when the theme changes.
  useEffect(() => {
    if (status !== 'ready') return undefined;
    const resize = new ResizeObserver(() => viewerRef.current?.resize());
    resize.observe(frameRef.current);
    const theme = new MutationObserver(() => setThemeTick((tick) => tick + 1));
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => {
      resize.disconnect();
      theme.disconnect();
    };
  }, [status]);

  useEffect(() => {
    if (status !== 'ready') return;
    const viewer = viewerRef.current;
    viewer.removeAllModels();
    viewer.addModel(buildHelixPdb(sequence), 'pdb');
    resetCamera(viewer, frameRef.current);
  }, [status, sequence]);

  // Runs after the model above is in place.
  useEffect(() => {
    if (status === 'ready') drawScene(viewerRef.current, { sequence, labels, width: frameRef.current.clientWidth });
  }, [status, sequence, labels, themeTick]);

  useEffect(() => {
    if (status !== 'ready') return;
    const viewer = viewerRef.current;
    if (spinning) viewer.spin('x', 0.6);
    else viewer.spin(false);
  }, [status, spinning]);

  const resetView = () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    resetCamera(viewer, frameRef.current);
    viewer.render();
  };

  const last = sequence.length;
  const caption = [
    t('viewer.caption', { count: last }),
    hydrogenBonds(sequence).length > 0 && t('viewer.bonds'),
    // In the first turn no bond is lost, so proline fits there.
    sequence.includes('P', 4) && t('viewer.proline'),
    t('viewer.drag')
  ].filter(Boolean).join(' ');

  return (
    <div className="helix-viewer" aria-labelledby="helix-title">
      <div className="helix-viewer-header">
        <span id="helix-title" className="section-kicker">{t('viewer.title')}</span>
        <div className="helix-controls">
          <button type="button" className="icon-btn helix-btn" onClick={() => setSpinning((on) => !on)} aria-pressed={spinning} disabled={status !== 'ready'}>
            {spinning ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            {t('viewer.spin')}
          </button>
          <button type="button" className="icon-btn helix-btn" onClick={() => setLabels((on) => !on)} aria-pressed={labels} disabled={status !== 'ready'}>
            <Tags size={15} aria-hidden="true" />
            {t('viewer.labels')}
          </button>
          <button type="button" className="icon-btn helix-btn" onClick={resetView} disabled={status !== 'ready'}>
            <RotateCcw size={15} aria-hidden="true" />
            {t('viewer.reset')}
          </button>
        </div>
      </div>

      <div ref={frameRef} className="helix-frame" role="img" aria-label={t('viewer.alt', { sequence, first: `${sequence[0]}1`, last: `${sequence[last - 1]}${last}` })}>
        <div ref={canvasRef} className="helix-canvas" />
        {status !== 'ready' && (
          <p className="helix-status" role="status">
            {status === 'error' ? t('viewer.unavailable') : t('viewer.loading')}
          </p>
        )}
      </div>

      <p className="helix-note">{caption}</p>
    </div>
  );
}
