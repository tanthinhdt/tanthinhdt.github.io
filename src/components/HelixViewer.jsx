import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Tags } from 'lucide-react';
import { helixPdb } from '../data/helixModel';
import { useLanguage } from '../useLanguage';

const RESIDUES = [
  { resi: 1, letter: 'T', kind: 'polar' },
  { resi: 2, letter: 'A', kind: 'hydrophobic' },
  { resi: 3, letter: 'N', kind: 'polar' },
  { resi: 4, letter: 'T', kind: 'polar' },
  { resi: 5, letter: 'H', kind: 'basic' },
  { resi: 6, letter: 'I', kind: 'hydrophobic' },
  { resi: 7, letter: 'N', kind: 'polar' },
  { resi: 8, letter: 'H', kind: 'basic' }
];

function readPalette() {
  const css = getComputedStyle(document.documentElement);
  const read = (name) => css.getPropertyValue(name).trim();
  return {
    hydrophobic: read('--residue-hydrophobic'),
    polar: read('--residue-polar'),
    basic: read('--residue-basic'),
    text: read('--text-primary'),
    muted: read('--text-muted'),
    surface: read('--surface')
  };
}

// Draws the model in the current theme colours. Safe to call repeatedly.
function drawScene(viewer, { labels }) {
  const palette = readPalette();

  viewer.removeAllLabels();
  viewer.removeAllShapes();
  viewer.setStyle({}, {});

  for (const { resi, kind } of RESIDUES) {
    viewer.setStyle(
      { resi },
      {
        cartoon: { color: palette[kind], thickness: 0.3, arrows: false },
        stick: { color: palette[kind], radius: 0.15 }
      }
    );
  }

  // Backbone hydrogen bonds, O(i) to N(i+4): the signature of an alpha-helix.
  for (let resi = 1; resi <= 4; resi += 1) {
    const [donor] = viewer.selectedAtoms({ resi: resi + 4, atom: 'N' });
    const [acceptor] = viewer.selectedAtoms({ resi, atom: 'O' });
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
    for (const { resi, letter } of RESIDUES) {
      viewer.addLabel(`${letter}${resi}`, {
        position: viewer.selectedAtoms({ resi, atom: 'CA' })[0],
        fontColor: palette.text,
        fontSize: 13,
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

export default function HelixViewer() {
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
        viewer.addModel(helixPdb, 'pdb');
        viewer.zoomTo();
        viewer.zoom(1.25);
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
    if (status === 'ready') drawScene(viewerRef.current, { labels });
  }, [status, labels, themeTick]);

  useEffect(() => {
    if (status !== 'ready') return;
    const viewer = viewerRef.current;
    if (spinning) viewer.spin('x', 0.6);
    else viewer.spin(false);
  }, [status, spinning]);

  const resetView = () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    viewer.zoomTo();
    viewer.zoom(1.25);
    viewer.render();
  };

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

      <div ref={frameRef} className="helix-frame" role="img" aria-label={t('viewer.alt')}>
        <div ref={canvasRef} className="helix-canvas" />
        {status !== 'ready' && (
          <p className="helix-status" role="status">
            {status === 'error' ? t('viewer.unavailable') : t('viewer.loading')}
          </p>
        )}
      </div>

      <p className="helix-note">{t('viewer.caption')}</p>
    </div>
  );
}
