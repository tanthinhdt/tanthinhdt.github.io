import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Newest year first; items keep their order within a year. Dates look like
// "2023" or "Nov 2024", so the year is always the last four characters.
export function groupByYear(items) {
  const groups = new Map();
  items.forEach((item) => {
    const year = item.year.slice(-4);
    groups.set(year, [...(groups.get(year) ?? []), item]);
  });
  return [...groups]
    .map(([year, yearItems]) => ({ year, items: yearItems }))
    .sort((a, b) => b.year.localeCompare(a.year));
}

// An item in a collapsed year cannot be scrolled to until that year is open,
// which is after the browser and ScrollToTop have already tried.
export function useOpenLinkedYear() {
  const { hash } = useLocation();

  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    const year = target?.closest('.year-card');
    if (!year || year.open) return;
    year.open = true;
    target.scrollIntoView({ block: 'start' });
  }, [hash]);
}
