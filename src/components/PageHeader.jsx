import React from 'react';

export default function PageHeader({ kicker, title, accent, description }) {
  return (
    <header className="page-header">
      <span className="section-kicker">{kicker}</span>
      <h1>
        {title} <span className="text-gradient">{accent}</span>
      </h1>
      <p>{description}</p>
    </header>
  );
}
