import DogIcon from './DogIcon.jsx';
import './Footer.css';

const columns = [
  { title: 'Explore', links: ['Pet Info', 'Lost & Found', 'Adopt a pet', 'Pet products'] },
  { title: 'Services', links: ['Vet care', 'Book an appointment', 'Post a pet'] },
  { title: 'Support', links: ['Help centre', 'Contact us', 'About PawHub'] },
];


export default function Footer() {
  return (
    <footer className="ft">
      <div className="ft-inner">
        <div className="ft-cta">
          <div>
            <h2>Lost or found a pet?</h2>
            <p>Post a report in a minute so the community can help.</p>
          </div>
          <div className="ft-cta-btns">
            <a href="#" className="ft-btn-amber">Report a lost pet</a>
            <a href="#" className="ft-btn-outline">Report a found pet</a>
          </div>
        </div>

        <div className="ft-cols">
          <div className="ft-brand">
            <a href="#" className="ft-logo"><DogIcon />PetaMeta</a>
            <p>Everything for your pet in one place.</p>
            <span>Emergency: <a href="#"><strong>[YOUR HOTLINE]</strong></a></span>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3>{col.title}</h3>
              {col.links.map((l) => <a key={l} href="#" className="ft-link">{l}</a>)}
            </nav>
          ))}
        </div>

        <div className="ft-bottom">
          <span>© {new Date().getFullYear()} PawHub. Made for pets and the people who love them.</span>
          <span className="ft-legal">
            <a href="#" className="ft-link">Privacy</a>
            <a href="#" className="ft-link">Terms</a>
            <a href="#" className="ft-link">Facebook</a>
            <a href="#" className="ft-link">Instagram</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
