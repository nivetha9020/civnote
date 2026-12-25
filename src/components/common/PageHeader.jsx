import React from 'react';

export function PageHeader({ eyebrow, title, subtitle, actions }) {
  return (
    <div className="page-intro">
      <div className="page-header-row">
        <div>
          {eyebrow && <div className="page-eyebrow">{eyebrow}</div>}
          <h1 className="page-title">{title}</h1>
          {subtitle && <p className="page-subtitle">{subtitle}</p>}
        </div>
        {actions && <div className="row-wrap">{actions}</div>}
      </div>
    </div>
  );
}
