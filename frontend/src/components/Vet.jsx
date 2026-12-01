import { useState } from 'react';
import './Section.css';
import './Vet.css';

const petTypes = ['Dog', 'Cat', 'Bird', 'Rabbit'];
const services = ['Check-up', 'Vaccination', 'Dental', 'Surgery'];
const perks = [
  'Check-ups and vaccinations',
  'Dental care, surgery and grooming',
  'Emergency clinics listed for urgent cases',
];

function Check() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="#F2A33A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

export default function Vet() {
  const [form, setForm] = useState({ petType: 'Dog', service: 'Check-up', city: '', date: '' });
  const [sent, setSent] = useState(false);
  const today = new Date().toISOString().split('T')[0]; // blocks past dates

  const set = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
    setSent(false);
  };

  function submit(e) {
    e.preventDefault();
    console.log('Booking request:', form); // later we send this to the backend
    setSent(true);
  }

  return (
    <section className="section vet">
      <div className="section-inner vet-grid">
        <div className="vet-text">
          <div className="section-eyebrow">Vet Care</div>
          <h2 className="section-title">Need vet care?</h2>
          <p className="vet-lead">Book an appointment with our experts, quickly and from anywhere.</p>
          <ul className="vet-perks">
            {perks.map((p) => (
              <li key={p}><Check /> {p}</li>
            ))}
          </ul>
        </div>

        <form className="vet-form" onSubmit={submit}>
          <h3>Book an appointment</h3>

          <div className="vet-fields">
            <label>Pet type
              <select value={form.petType} onChange={set('petType')}>
                {petTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label>Service
              <select value={form.service} onChange={set('service')}>
                {services.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label>City
              <input type="text" required placeholder="Your city" value={form.city} onChange={set('city')} />
            </label>
            <label>Preferred date
              <input type="date" required min={today} value={form.date} onChange={set('date')} />
            </label>
          </div>

          <button type="submit" className="vet-submit">Find a vet and book</button>

          <p className="vet-msg" role="status" aria-live="polite">
            {sent && `Request received for ${form.petType.toLowerCase()} ${form.service.toLowerCase()} in ${form.city}. (Demo only: saving bookings comes later.)`}
          </p>

          <p className="vet-emergency">
            Emergency? <a href="#">Call [YOUR HOTLINE]</a>
          </p>
        </form>
      </div>
    </section>
  );
}
