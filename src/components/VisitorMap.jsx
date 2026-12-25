import React, { useEffect, useRef, useState } from 'react';
import visitorData from '../data/visitorCountries.json';
import { useLanguage } from '../useLanguage';

const { countries, updated } = visitorData;
const LISTED = 8;
const MIN_RADIUS = 4;
const MAX_RADIUS = 22;

const maxVisitors = Math.max(1, ...countries.map(({ visitors }) => visitors));
const visitedCodes = new Set(countries.map(({ code }) => code));
const radiusOf = (visitors) => Math.max(MIN_RADIUS, MAX_RADIUS * Math.sqrt(visitors / maxVisitors));
const flagOf = (code) => String.fromCodePoint(...[...code].map((letter) => 127397 + letter.charCodeAt(0)));

function MapFigure({ map, nameOf, label }) {
  const [active, setActive] = useState(null);
  const { MAP_WIDTH, MAP_HEIGHT, countryShapes, countryMarkers } = map;
  // Largest first, so that small bubbles stay on top and reachable.
  const bubbles = countries.filter(({ code }) => countryMarkers[code]);
  const shown = bubbles.find(({ code }) => code === active);

  return (
    <>
      <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} role="img" aria-label={label}>
        <g aria-hidden="true">
          {countryShapes.map(([code, path], index) => (
            <path key={index} d={path} className={`visitor-map-country${visitedCodes.has(code) ? ' is-visited' : ''}`} />
          ))}
        </g>
        {bubbles.map(({ code, visitors }) => {
          const [cx, cy] = countryMarkers[code];
          const radius = radiusOf(visitors);
          const handlers = { onPointerEnter: () => setActive(code), onPointerLeave: () => setActive(null) };
          return (
            <g key={code} {...handlers}>
              <circle className="visitor-map-bubble" cx={cx} cy={cy} r={radius} />
              <circle fill="transparent" cx={cx} cy={cy} r={Math.max(radius, 12)} />
            </g>
          );
        })}
      </svg>
      {shown && (
        <div
          className="visitor-map-tooltip"
          style={{
            left: `${Math.min(85, Math.max(15, (countryMarkers[shown.code][0] / MAP_WIDTH) * 100))}%`,
            top: `${(countryMarkers[shown.code][1] / MAP_HEIGHT) * 100}%`,
            marginTop: `${-radiusOf(shown.visitors) / 2 - 8}px`
          }}
        >
          <strong>{shown.visitors}</strong> {nameOf(shown)}
        </div>
      )}
    </>
  );
}

// Hidden until the Umami workflow has saved real numbers.
export const hasVisitorData = countries.length > 0;

export default function VisitorMap() {
  const { language, t } = useLanguage();
  const frameRef = useRef(null);
  const [map, setMap] = useState(null);
  const [failed, setFailed] = useState(false);

  // The outlines are a separate chunk, loaded when the map is about to appear.
  useEffect(() => {
    let cancelled = false;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      import('../data/worldMap')
        .then((module) => { if (!cancelled) setMap(module); })
        .catch(() => { if (!cancelled) setFailed(true); });
    }, { rootMargin: '300px' });
    observer.observe(frameRef.current);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  // English names come from the data, so the prerendered text always matches.
  const regionNames = language === 'en' ? null : new Intl.DisplayNames([language], { type: 'region' });
  const nameOf = ({ code, name }) => regionNames?.of(code) ?? name;

  const listed = countries.slice(0, LISTED);
  const others = countries.slice(LISTED).reduce((sum, { visitors }) => sum + visitors, 0);

  return (
    <div className="panel visitor-countries-panel">
      <div className="visitor-map-layout">
        <div ref={frameRef} className="visitor-map">
          {map && <MapFigure map={map} nameOf={nameOf} label={t('home.visitorsLabel')} />}
          {failed && <p className="helix-status">{t('visitorMap.unavailable')}</p>}
        </div>

        <ol className="visitor-country-list" aria-label={t('home.countryList')}>
          {listed.map((country) => (
            <li key={country.code} className="visitor-country">
              <span className="visitor-flag" aria-hidden="true">{flagOf(country.code)}</span>
              <span>{nameOf(country)}</span>
              <strong>{country.visitors}</strong>
            </li>
          ))}
          {others > 0 && (
            <li className="visitor-country">
              <span className="visitor-flag" aria-hidden="true">🌎</span>
              <span>{t('countries.Other countries')}</span>
              <strong>{others}</strong>
            </li>
          )}
        </ol>
      </div>
      <p className="visitor-data-note">{t('visitorMap.updated', { date: updated })}</p>
    </div>
  );
}
