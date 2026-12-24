import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function YearCard({ year, icon: Icon, count, defaultOpen, children }) {
  return (
    <motion.details
      className="panel year-card"
      open={defaultOpen}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <summary>
        <h2>
          <Icon size={20} aria-hidden="true" />
          {year}
        </h2>
        <span className="year-card__count">{count}</span>
        <ChevronDown className="year-card__chevron" size={20} aria-hidden="true" />
      </summary>
      {children}
    </motion.details>
  );
}
