import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PageHeader({ eyebrow, title, desc, back, actions }) {
  return (
    <header className="page-head">
      <div>
        {back && (
          <Link to={back.to} className="back-link">
            <ArrowLeft size={16} strokeWidth={1.5} />
            {back.label}
          </Link>
        )}
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1 className="page-title">{title}</h1>
        {desc && <p className="page-desc">{desc}</p>}
      </div>
      {actions && <div className="btn-row">{actions}</div>}
    </header>
  );
}
