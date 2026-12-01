import { useState } from 'react';
import './Section.css';
import './LostFound.css';

// Placeholder data. Later this will come from the database.
const reports = [
  ...[1, 2, 3, 4].map((n) => ({ id: `l${n}`, type: 'lost', name: '[PET NAME]', breed: '[BREED] · [COLOUR]', place: '[AREA, CITY]', time: '[TIME AGO]' })),
  ...[1, 2, 3, 4].map((n) => ({ id: `f${n}`, type: 'found', name: '[PET TYPE]', breed: '[BREED] · [COLOUR]', place: '[AREA, CITY]', time: '[TIME AGO]' })),
];

export default function LostFound() {
  const [tab, setTab] = useState('lost');
  const shown = reports.filter((r) => r.type === tab);

  return (
    <section className="section lf">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">Lost &amp; Found</div>
            <h2 className="section-title">Help bring them home</h2>
            <p className="section-sub">Recent reports from your community. Seen one? Tell the owner.</p>
          </div>

          <div className="lf-controls">
            <div className="lf-tabs" role="tablist" aria-label="Report type">
              {['lost', 'found'].map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tab === t}
                  className={tab === t ? 'active' : ''}
                  onClick={() => setTab(t)}
                >
                  {t === 'lost' ? 'Lost' : 'Found'}
                </button>
              ))}
            </div>
            <a href="#" className="view-all">View all →</a>
          </div>
        </div>

        <div className="lf-grid">
          {shown.map((r) => (
            <article className="lf-card" key={r.id}>
              <div className="lf-photo">
                pet photo
                <span className={`lf-chip ${r.type}`}>{r.type.toUpperCase()}</span>
              </div>
              <div className="lf-body">
                <strong>{r.name}</strong>
                <span>{r.breed}</span>
                <span className="lf-place">{r.type === 'lost' ? 'Last seen' : 'Found'}: {r.place}</span>
                <span className="lf-time">{r.time}</span>
                <a href="#" className="lf-seen">{r.type === 'lost' ? "I've seen this pet" : 'This is my pet'}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
