import { ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { PART_TIPS, SOURCES } from '../content/resources.js';

export default function Resources() {
  return (
    <>
      <PageHeader
        title="Tài liệu và mẹo từng part"
        desc="Chỉ dùng nguồn hợp pháp. Sách ETS có bản quyền nên web không chứa đề hay audio của sách: hãy mua sách và chấm ở trang Phiếu ETS."
      />

      <section className="tips-grid">
        {PART_TIPS.map((p, i) => (
          <article key={p.part} className="card tip rise" style={{ '--i': i }}>
            <header className="tip-head">
              <span className="tag">Part {p.part}</span>
              <span className="card-title">{p.name}</span>
              <span className="muted mono tip-count">{p.count} câu</span>
            </header>
            <ul className="tip-list">
              {p.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {SOURCES.map((g) => (
        <section key={g.group} className="section">
          <h2 className="section-title">{g.group}</h2>
          <div className="card source-list">
            {g.items.map((s) =>
              s.url ? (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="source is-link">
                  <span>
                    <span className="source-name">{s.name}</span>
                    <span className="muted">{s.note}</span>
                  </span>
                  <ArrowUpRight size={16} strokeWidth={1.5} className="muted" />
                </a>
              ) : (
                <div key={s.name} className="source">
                  <span>
                    <span className="source-name">{s.name}</span>
                    <span className="muted">{s.note}</span>
                  </span>
                </div>
              )
            )}
          </div>
        </section>
      ))}
    </>
  );
}
