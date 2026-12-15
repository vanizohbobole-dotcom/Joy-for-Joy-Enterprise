import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, Check, ChevronDown, Handshake, Leaf, Mail, MapPin, Menu, Phone, ShieldCheck, Sprout, Star, Users, X } from 'lucide-react';
import heroArt from './assets/homepage-hero.jpg';
import youngCrops from './assets/young-crops.jpg';
import './styles.css';

const phone = '+256761610061';
const email = 'joyforjoyenterprise@gmail.com';

function BrandMark() {
  return <a className="brand" href="#home" aria-label="Joy for Joy Enterprise home">
    <span className="brand-icon"><Sprout size={30} strokeWidth={2.5} /></span>
    <span className="brand-name">Joy for Joy <b>Enterprise</b></span>
  </a>;
}

const benefits = [
  { icon: Leaf, title: '100% Organic', detail: 'Safe for soil & health' },
  { icon: Sprout, title: 'Boosts Crop Yield', detail: 'Get more from your harvest' },
  { icon: ShieldCheck, title: 'Eco-Friendly', detail: 'A greener environment' },
  { icon: Handshake, title: 'Affordable', detail: 'Good value for money' },
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  return <>
    <div className="topbar">
      <div className="topbar-inner">
        <a href="#contact"><MapPin size={16} fill="currentColor" /> Bidibidi, Yumbe – Uganda</a>
        <a href={`tel:${phone}`}><Phone size={16} fill="currentColor" /> {phone}</a>
        <a href={`mailto:${email}`}><Mail size={17} fill="currentColor" /> {email}</a>
        <span className="top-slogan">Green Agriculture, Better Tomorrow!</span>
      </div>
    </div>

    <header className="site-header">
      <div className="header-inner">
        <BrandMark />
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
          <a className="nav-link active" href="#home" onClick={closeMenu}><span className="nav-icon">⌂</span> Home</a>
          <a className="nav-link" href="#about" onClick={closeMenu}><Users size={18} /> About Us</a>
          <a className="nav-link" href="#products" onClick={closeMenu}><Sprout size={19} /> Our Products <ChevronDown size={15} /></a>
          <a className="nav-link" href="#benefits" onClick={closeMenu}><Star size={18} fill="currentColor" /> Benefits</a>
          <a className="nav-link" href="#contact" onClick={closeMenu}><Mail size={18} /> Contact Us</a>
        </nav>
      </div>
    </header>

    <main>
      <section className="hero" id="home" aria-label="Joy for Joy organic powder fertilizer">
        <img className="hero-art" src={heroArt} alt="Joy for Joy Enterprise organic powder fertilizer, with a farmer and thriving green crops" />
        <a className="hero-action" href={`tel:${phone}`} aria-label="Call Joy for Joy Enterprise to order organic fertilizer"><span className="sr-only">Call to order</span></a>
      </section>

      <section className="benefit-strip" id="benefits" aria-label="Fertilizer benefits">
        <div className="benefit-inner">{benefits.map(({ icon: Icon, title, detail }) => <article className="benefit" key={title}>
          <span className="benefit-icon"><Icon size={34} strokeWidth={2.3} /></span>
          <span><strong>{title}</strong><small>{detail}</small></span>
        </article>)}</div>
      </section>

      <section className="details" id="about">
        <div className="details-grid">
          <article className="about-card">
            <h2>About Us</h2>
            <p>Joy for Joy Enterprise is a local business based in Bidibidi Refugee Settlement, Zone 2, Village 1 (Swingi), Yumbe – Uganda.</p>
            <p>We produce and supply high-quality organic powder fertilizer to support farmers and promote sustainable agriculture.</p>
            <a className="pill-link" href="#contact">Learn More <ArrowRight size={18} /></a>
          </article>
          <div className="crop-photo" style={{ backgroundImage: `linear-gradient(0deg, #063b1c18, #063b1c00), url(${youngCrops})` }} role="img" aria-label="Young crop growing in rich, healthy soil" />
          <article className="products-card" id="products">
            <h2>Our Products</h2>
            <ul>
              {['Organic Powder Fertilizer', 'Natural Soil Conditioner', 'Plant Nutrition Solution'].map(item => <li key={item}><span><Check size={16} /></span>{item}</li>)}
            </ul>
            <a className="pill-link" href={`mailto:${email}?subject=Fertilizer%20order`}>Order Today <ArrowRight size={18} /></a>
          </article>
          <article className="contact-card" id="contact">
            <h2>Contact Us</h2>
            <a className="contact-line" href="#contact"><MapPin /><span>Bidibidi, Yumbe – Uganda</span></a>
            <a className="contact-line phone-line" href={`tel:${phone}`}><Phone /><strong>{phone}</strong></a>
            <a className="contact-line email-line" href={`mailto:${email}`}><Mail /><span>{email}</span></a>
            <div className="socials" aria-label="Social links">
              <a className="social facebook" href={`https://www.facebook.com/search/top?q=joy%20for%20joy%20enterprise`} aria-label="Facebook">f</a>
              <a className="social whatsapp" href={`https://wa.me/256761610061`} aria-label="WhatsApp">w</a>
              <a className="social youtube" href="https://www.youtube.com/" aria-label="YouTube">▶</a>
            </div>
          </article>
        </div>
      </section>
    </main>

    <footer className="footer"><span>Together for a Greener and Food Secure Community</span></footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
