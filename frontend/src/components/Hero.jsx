import PetIllustration from "../svgImage/PetImage"
import './Hero.css';




export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-text">
         
          <h1>Care for them. Find them. <span>Love them.</span></h1>
          <p>
            Learn how to care for your pet, bring lost pets home, adopt a new friend,
            find a vet fast and shop trusted products.
          </p>
          <div className="hero-bagde hero-actions">
            <a href="#" className="btn-primary">Report a lost pet</a>
            <a href="#" className="btn-outline">Browse pets</a>
          </div>
        </div>

        <div className="hero-tiles" aria-label="Quick links">
          <PetIllustration />
        </div>
      </div>
    </section>
  );
}
