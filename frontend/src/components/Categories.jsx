import './Section.css';
import './Categories.css';

const categories = [
  { name: 'Dogs', text: 'Guides · Adopt' },
  { name: 'Cats', text: 'Guides · Adopt' },
  { name: 'Birds', text: 'Guides · Buy' },
  { name: 'Rabbits', text: 'Guides · Adopt' },
  { name: 'Fish', text: 'Guides · Buy' },
  { name: 'Other pets', text: 'See everything', featured: true },
];

export default function Categories() {
  return (
    <section className="section">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">Pet Info</div>
            <h2 className="section-title">Pet Categories</h2>
            <p className="section-sub">Care guides, adoption listings and products for every kind of companion.</p>
          </div>
          <a href="#" className="view-all">View all pets →</a>
        </div>

        <div className="cat-grid">
          {categories.map((c) => (
            <a href="#" key={c.name} className={`cat-card ${c.featured ? 'featured' : ''}`}>
              <div className="cat-photo">photo</div>
              <div className="cat-body">
                <strong>{c.name}</strong>
                <span>{c.text}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
