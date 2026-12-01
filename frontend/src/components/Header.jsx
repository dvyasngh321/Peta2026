import { useState } from 'react';
import DogIcon from './DogIcon.jsx';
import './Header.css';

const links = [
  ['Pet Info', '#'],
  ['Buy or Sell', '#'],
  ['Adopt', '#'],
  ['Products', '#'],
  ['Vet Care', '#'],
];

  

export default function Header() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  function search(e) {
    e.preventDefault();
    console.log('Search for:', query); // we connect this to real search later
  }

  return (
    <header className="hdr">
      <div className="hdr-top">
        <span>
          Pet emergency? Call the 24-hour vet line:{' '}
          <a href="#"><strong>+1544682900</strong></a>
        </span>
        <span className="hdr-top-links">
          <a href="#">singh.dvya05@gmail.com</a>
          
          <a href="#">Log in</a>
        </span>
      </div>

      <div className="hdr-main">
        <a href="#" className="hdr-logo"><DogIcon/> PetaMeta</a>

        <form className="hdr-search" role="search" onSubmit={search}>
          <label htmlFor="site-search" className="sr-only">Search PawHub</label>
          <input
            id="site-search"
            type="search"
            placeholder="Search breeds, vets, products…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        <nav className="hdr-nav" aria-label="Main">
          {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </nav>

        <a href="#" className="hdr-cta">Report lost pet</a>
        <a href="#" className="hdr-cta">Report Found pet</a>

        <button
          className="hdr-burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <nav className="hdr-mobile" aria-label="Mobile">
          <form role="search" onSubmit={search}>
            <input
              type="search"
              aria-label="Search PawHub"
              placeholder="Search…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
          {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
          <a href="#" className="hdr-cta">Report lost pet</a>
          <a href="#" className="hdr-login">Log in</a>
        </nav>
      )}
    </header>
  );
}