import React, { useEffect, useRef, useState } from 'react';
import { Minus, Plus, RotateCcw, X } from 'lucide-react';
import { useLanguage } from '../useLanguage';

const MIN_SCALE = 1;
const MAX_SCALE = 5;
const CLICK_SCALE = 2.5;
const DRAG_THRESHOLD = 5;
const FITTED = { scale: 1, x: 0, y: 0 };

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

// Mount with an image to open; every way of closing goes through the dialog's
// close event, so the browser returns focus to the control that opened it.
export default function ImageViewer({ src, alt, onClose }) {
  const { t } = useLanguage();
  const dialogRef = useRef(null);
  const stageRef = useRef(null);
  const imageRef = useRef(null);
  const pointers = useRef(new Map());
  const gesture = useRef({ moved: false, onImage: false });
  const [view, setView] = useState(FITTED);
  const [dragging, setDragging] = useState(false);

  // Keep the image from being dragged out of the stage.
  const constrain = ({ scale, x, y }) => {
    const stage = stageRef.current;
    const image = imageRef.current;
    if (!stage || !image || scale <= MIN_SCALE) return FITTED;
    const maxX = Math.max(0, (image.offsetWidth * scale - stage.clientWidth) / 2);
    const maxY = Math.max(0, (image.offsetHeight * scale - stage.clientHeight) / 2);
    return { scale, x: clamp(x, -maxX, maxX), y: clamp(y, -maxY, maxY) };
  };

  // Scale around a point given relative to the stage centre.
  const zoomBy = (factor, point = { x: 0, y: 0 }) => setView((current) => {
    const scale = clamp(current.scale * factor, MIN_SCALE, MAX_SCALE);
    const ratio = scale / current.scale;
    return constrain({
      scale,
      x: point.x - (point.x - current.x) * ratio,
      y: point.y - (point.y - current.y) * ratio
    });
  });

  const panBy = (dx, dy) => setView((current) => (
    constrain({ ...current, x: current.x + dx, y: current.y + dy })
  ));

  const fromCentre = (clientX, clientY) => {
    const rect = stageRef.current.getBoundingClientRect();
    return { x: clientX - rect.left - rect.width / 2, y: clientY - rect.top - rect.height / 2 };
  };

  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => { root.style.overflow = previousOverflow; };
  }, []);

  useEffect(() => {
    // React attaches wheel and touch listeners as passive, so they could not
    // prevent the browser's own zooming and scrolling.
    const stage = stageRef.current;
    const handleWheel = (event) => {
      event.preventDefault();
      zoomBy(Math.exp(-clamp(event.deltaY, -100, 100) * 0.0025), fromCentre(event.clientX, event.clientY));
    };
    // Without this the browser reads a swipe as a scroll fling and swallows a
    // tap on Close that follows it. Pointer events still fire.
    const handleTouchStart = (event) => event.preventDefault();
    const handleResize = () => setView(FITTED);
    stage.addEventListener('wheel', handleWheel, { passive: false });
    stage.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('resize', handleResize);
    return () => {
      stage.removeEventListener('wheel', handleWheel);
      stage.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handlePointerDown = (event) => {
    if (event.button !== 0) return;
    if (pointers.current.size === 0) {
      gesture.current = { moved: false, onImage: event.target === imageRef.current, startX: event.clientX, startY: event.clientY };
    } else {
      gesture.current.moved = true;
    }
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    stageRef.current.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;
    const next = { x: event.clientX, y: event.clientY };
    const other = [...pointers.current].find(([id]) => id !== event.pointerId)?.[1];
    pointers.current.set(event.pointerId, next);

    if (other) {
      const before = Math.hypot(previous.x - other.x, previous.y - other.y);
      const after = Math.hypot(next.x - other.x, next.y - other.y);
      panBy((next.x - previous.x) / 2, (next.y - previous.y) / 2);
      if (before > 0) zoomBy(after / before, fromCentre((next.x + other.x) / 2, (next.y + other.y) / 2));
      return;
    }

    const { startX, startY, moved } = gesture.current;
    if (!moved && Math.hypot(next.x - startX, next.y - startY) < DRAG_THRESHOLD) return;
    gesture.current.moved = true;
    setDragging(true);
    panBy(next.x - previous.x, next.y - previous.y);
  };

  const handlePointerEnd = (event) => {
    if (!pointers.current.delete(event.pointerId) || pointers.current.size > 0) return;
    setDragging(false);
    if (event.type === 'pointercancel' || gesture.current.moved) return;
    if (!gesture.current.onImage) close();
    else if (view.scale > MIN_SCALE) setView(FITTED);
    else zoomBy(CLICK_SCALE, fromCentre(event.clientX, event.clientY));
  };

  const handleKeyDown = (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const actions = {
      '+': () => zoomBy(1.5),
      '=': () => zoomBy(1.5),
      '-': () => zoomBy(1 / 1.5),
      0: () => setView(FITTED),
      ArrowLeft: () => panBy(80, 0),
      ArrowRight: () => panBy(-80, 0),
      ArrowUp: () => panBy(0, 80),
      ArrowDown: () => panBy(0, -80)
    };
    if (!actions[event.key]) return;
    event.preventDefault();
    actions[event.key]();
  };

  const zoomed = view.scale > MIN_SCALE;

  return (
    <dialog ref={dialogRef} className="image-viewer" aria-label={alt} onClose={onClose} onKeyDown={handleKeyDown}>
      <div className="image-viewer__bar">
        <button type="button" className="icon-btn" onClick={() => zoomBy(1 / 1.5)} disabled={!zoomed} aria-label={t('imageViewer.zoomOut')} title={t('imageViewer.zoomOut')}><Minus size={18} /></button>
        <button type="button" className="icon-btn" onClick={() => zoomBy(1.5)} disabled={view.scale >= MAX_SCALE} aria-label={t('imageViewer.zoomIn')} title={t('imageViewer.zoomIn')}><Plus size={18} /></button>
        <button type="button" className="icon-btn" onClick={() => setView(FITTED)} disabled={!zoomed} aria-label={t('imageViewer.reset')} title={t('imageViewer.reset')}><RotateCcw size={18} /></button>
        <button type="button" className="icon-btn" onClick={close} aria-label={t('imageViewer.close')} title={t('imageViewer.close')}><X size={18} /></button>
      </div>
      <div
        ref={stageRef}
        className="image-viewer__stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        <img
          ref={imageRef}
          src={src}
          alt={alt}
          draggable={false}
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
            transition: dragging ? 'none' : undefined,
            cursor: dragging ? 'grabbing' : zoomed ? 'grab' : 'zoom-in'
          }}
        />
      </div>
    </dialog>
  );
}
