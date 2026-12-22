import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Leaf, Menu, ShieldCheck, X } from 'lucide-react';
import './App.css';

import logo from './assets/Group 759.png';
import footerLogo from './assets/Group 759 transparent.png';
import careLogo from './assets/telth logo.png';
import natlifeLogo from './assets/Natlife logo.png';
import heroImage from './assets/devices.gif';
import dashboardImage from './assets/Telth Mart Health Dashboard.png';
import dashboardBackground from './assets/Personalized dashboard.png';
import familyImage from './assets/one family section image.png';
import natlifeProducts from './assets/natlife products.gif';
import natlifeSectionArt from './assets/natlife section.png';
import mobileQrCode from './assets/telthmart.png';
import shopperImage from './assets/Customer image.png';
import sellerImage from './assets/Seller image.png';
import natlifeCategory from './assets/natlife products.gif';
import fashionCategory from './assets/wearables.gif';
import electronicsCategory from './assets/accesories.gif';
import wellnessCategory from './assets/fitness.gif';
import pharmacyCategory from './assets/medicines.gif';
import homeCategory from './assets/clothes.gif';
import smartHomeCategory from './assets/electronics.gif';
import careCategory from './assets/skincare.gif';
import familyCategory from './assets/babycare.gif';

const links = [
  ['All Departments', '#departments'], ['Popular Picks', '#picks'], ['AI Shopping', '#dashboard'],
  ['Family Circle', '#family'], ['NatLife Organic', '#natlife'], ['For Sellers', '#audience'],
  ['Mobile Apps', '#mobile'], ['Privacy', '#privacy'],
];

const departments = [
  { title: 'Organic & Grocery', url: 'https://shop.telthmart.com/collections/grocery-food', image: natlifeCategory },
  { title: 'Fashion & Lifestyle', url: 'https://shop.telthmart.com/collections/womens-fashion', image: fashionCategory },
  { title: 'Electronics & Gadgets', url: 'https://shop.telthmart.com/collections/technology-accessories', image: electronicsCategory },
  { title: 'Health & Wellness', handle: 'health-wellness', image: wellnessCategory },
  { title: 'ePharmacy', handle: 'epharmacy', image: pharmacyCategory },
  { title: 'Home & Living', handle: 'home-living', image: homeCategory },
  { title: 'Smart Housing',  url: 'https://shop.telthmart.com/collections/technology-accessories', image: smartHomeCategory },
  { title: 'Personal Care', url: 'https://shop.telthmart.com/collections/health-beauty', image: careCategory },
  { title: 'Family & Kids', url: 'https://shop.telthmart.com/collections/kids', image: familyCategory },
];

const SHOPIFY_STORE_URL = 'https://shop.telthmart.com';

const privacyItems = [
  ['Opt-in Only', 'Nothing sensitive is connected unless you actively choose it.'],
  ['Family Boundaries', 'Every family member keeps independent permissions and control.'],
  ['Minimal Sharing', 'Use only the information needed for the experience you request.'],
  ['No Medical-data Sales', 'Your medical data is not a product and will not be sold.'],
];

const questions = [
  ['How does Telth Mart personalize my experience?', 'Personalize your marketplace around your interests, family needs and lifestyle preferences. Any health related connection is optional and requires your consent.'],
  ['Is Telth Mart secure and private?', 'You stay in control of your experience. Sensitive information is opt-in, and each family member can manage their own permissions.'],
  ['How do I shop on Telth Mart?', 'Explore departments and product collections, then continue to the Telth Mart marketplace to shop.'],
  ['Can sellers and brands join Telth Mart?', 'Yes. Sellers and brands can use the seller enquiry link to learn more about joining the marketplace.'],
];

function SectionTitle({ eyebrow, title, detail, light = false }) {
  return <div className={`section-title${light ? ' section-title-light' : ''}`}>
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{detail && <p>{detail}</p>}
  </div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openQuestion, setOpenQuestion] = useState(-1);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const dashboardRef = useRef(null);

  useEffect(() => {
    const section = dashboardRef.current;
    if (!section || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        section.classList.add('dashboard-visible');
        observer.unobserve(section);
      }
    }, { threshold: 0.12 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return <div className="site-shell">
    <div className="announcement" aria-label="One marketplace · Your health · Your family · Your entire life">
      <span className="sr-only">ONE MARKETPLACE · YOUR HEALTH · YOUR FAMILY · YOUR ENTIRE LIFE</span>
      <div className="announcement-track" aria-hidden="true">
        <span>ONE MARKETPLACE · YOUR HEALTH · YOUR FAMILY · YOUR ENTIRE LIFE</span>
      </div>
    </div>
    <header className="site-header">
      <div className="header-main wrap">
        <a href="#top" className="logo-link" aria-label="Telth Mart home"><img src={logo} alt="Telth Mart" /></a>
        <div className="header-actions">
          <a className="button button-green" href="#natlife"><Leaf size={17} /> Explore NatLife Products</a>
          <a className="button button-outline sign-in" href="https://shop.telthmart.com/">Sign In</a>
          <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </div>
      <nav className={`main-nav wrap${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
    </header>

    <main id="top">
      <section className="hero wrap" style={{ backgroundImage: `linear-gradient(90deg, rgba(29,20,16,.62), rgba(28,17,12,.48)), url("${heroImage}")` }}>
        <div className="hero-content">
          <h1>Telth Mart — World’s First Personalized Life-Centric Marketplace</h1>
          <a className="button button-glass" href="#departments">Explore the Marketplace</a>
        </div>
      </section>

      <section className="departments section wrap" id="departments">
        <SectionTitle eyebrow="Explore the Marketplace" title={<>Everything You Need.<br />All in One Place.</>} detail="Discover everyday essentials across the categories that matter most." />
        <div className="department-grid">
          {departments.map(({ title, handle, url, image: imageSrc }) => <a className="department-card" href={url || `${SHOPIFY_STORE_URL}/collections/${handle}`} key={title}>
            <img src={imageSrc} alt="" loading="lazy" /><h3>{title}</h3>
          </a>)}
        </div>
        <a className="button button-outline department-cta" href="https://shop.telthmart.com/">Explore Department</a>
      </section>

      <section ref={dashboardRef} className="dashboard-section section" id="dashboard" style={{ '--dashboard-art': `url("${dashboardBackground}")` }}>
        <div className="wrap dashboard-inner">
          <SectionTitle eyebrow="Built Around Your Life" title={<>A Personalized dashboard for your<br className="desktop-break" /> health related tracking</>} detail="One connected experience for your family, your preferences and your everyday needs." />
          <div className="dashboard-art"><img className="dashboard-image" src={dashboardImage} alt="Telth Mart personalized health and shopping dashboard" loading="lazy" /></div>
        </div>
      </section>

      <section className="family-section section wrap" id="family">
        <div className="family-layout">
          <img className="family-image" src={familyImage} alt="A family sharing a meal together" loading="lazy" />
          <div className="family-copy">
            <span className="eyebrow">My Family Circle</span><h3>One Family.<br />Many Needs.<br />One Smart Experience.</h3>
            <p>Bring the practical parts of family life into one calm, coordinated space without losing individual choice.</p>
            <ol>{[
              ['My Life Dashboard', 'Discover categories that reflect your interests and daily needs.'],
              ['My Family Circle', 'Organize household shopping lists and member-specific preferences.'],
              ['My AI Assistant', 'Explore helpful product comparisons, lists and replenishment suggestions.'],
              ['Connected Care', 'Optionally access appropriate healthcare products and services through TELTH.'],
            ].map(([title, copy], i) => <li key={title}><span>{String(i + 1).padStart(2, '0')}</span><div><b>{title}</b><small>{copy}</small></div></li>)}</ol>
            <div className="family-note"><Check size={19} />Each family member’s privacy, consent and permissions are respected.</div>
          </div>
        </div>
      </section>

      <section className="natlife-section section wrap" id="natlife">
        <img className="natlife-banner-art" src={natlifeSectionArt} alt="NatLife Organics: Verified Organic, Trusted Origins, Better Living" loading="lazy" />
        <a className="natlife-banner-link" href="https://shop.telthmart.com/collections/grocery-food" aria-label="Explore NatLife products"></a>
      </section>

      <section className="brands-section section wrap" id="brands">
        <SectionTitle eyebrow="Our Brands" title="Best From Us" />
        <div className="brand-tiles"><a href="#natlife"><img src={natlifeLogo} alt="NatLife" loading="lazy" /></a><a href="#top"><img src={careLogo} alt="Telth Care" loading="lazy" /></a></div>
      </section>

      <section className="mobile-section section wrap" id="mobile">
        <span className="mobile-stripes" aria-hidden="true" />
        <div className="mobile-copy"><span className="eyebrow">Made for Every Day</span><h2>Scan this QR to<br />enter Telth Mart</h2></div>
        <div className="mobile-device-stage"><img className="mobile-image mobile-qr-image" src={mobileQrCode} alt="QR code to open the Telth Mart website" loading="lazy" /></div>
      </section>

      <section className="audience-section section wrap" id="audience">
        <div className="audience-grid">
          <article className="audience-card"><img src={shopperImage} alt="Shopper browsing Telth Mart" loading="lazy" /><div><span>For Shoppers</span><h3>Life’s essentials,<br />beautifully together.</h3><p>Discover all-category shopping, curated organic options, family-focused lists and optional personalization.</p><a className="button button-glass" href="https://shop.telthmart.com/">Start Shopping</a></div></article>
          <article className="audience-card"><img src={sellerImage} alt="Seller sharing his store" loading="lazy" /><div><span>For Sellers &amp; Manufacturers</span><h3>Your products.<br />A new audience.</h3><p>Bring your brand to the proposed multi-vendor marketplace with dedicated storefronts and transparent onboarding standards.</p><a className="button button-glass" href="mailto:info@mytelth.com?subject=Become%20a%20Telth%20Mart%20seller">Become a Seller</a></div></article>
        </div>
      </section>

      <section className="privacy-section section wrap" id="privacy">
        <SectionTitle eyebrow="Privacy First" title="Your Data. Your Choices." detail="You stay in control of your marketplace experience." />
        <div className="privacy-grid">{privacyItems.map(([title, detail], i) => <article className="privacy-card" key={title}><span>{String(i + 1).padStart(2, '0')}</span><h3><ShieldCheck size={19} />{title}</h3><p>{detail}</p></article>)}</div>
      </section>

      <section className="faq-section section" id="faq"><div className="wrap faq-wrap">
        <SectionTitle eyebrow="Need to Know" title="Frequently Asked Questions" />
        <div className="faq-list">{questions.map(([question, answer], i) => <article className={`faq-item${openQuestion === i ? ' active' : ''}`} key={question}>
          <button onClick={() => setOpenQuestion(openQuestion === i ? -1 : i)} aria-expanded={openQuestion === i}>{question}<span>{openQuestion === i ? <X size={17} /> : <span className="plus">+</span>}</span></button>
          {openQuestion === i && <p>{answer}</p>}
        </article>)}</div>
      </div></section>
    </main>

    <footer className="site-footer"><div className="wrap footer-inner">
      <a href="#top" className="footer-logo"><img src={footerLogo} alt="Telth Mart" /></a>
      <nav className="footer-nav" aria-label="Footer navigation">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
      <form className="newsletter" onSubmit={e => { e.preventDefault(); if (email.trim()) setSubscribed(true); }}>
        <label htmlFor="newsletter-email">{subscribed ? 'Thanks for joining us!' : 'Join our newsletter'}</label>
        <div><input id="newsletter-email" type="email" placeholder="Your email" value={email} onChange={e => { setEmail(e.target.value); setSubscribed(false); }} required /><button type="submit">Subscribe <ArrowRight size={16} /></button></div>
      </form>
      <nav className="footer-socials" aria-label="Telth Mart social media">
        <a href="https://x.com/telthmart" target="_blank" rel="noreferrer" aria-label="X">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5 19 19.5M19 4.5 5 19.5"/></svg>
        </a>
        <a href="https://www.linkedin.com/company/telth/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path className="social-fill" d="M5.2 8.6a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2ZM3.4 10h3.6v10.6H3.4zM9.2 10h3.45v1.45h.05a3.8 3.8 0 0 1 3.42-1.78c3.66 0 4.34 2.4 4.34 5.52v5.41h-3.6v-4.8c0-1.15-.02-2.62-1.6-2.62-1.6 0-1.84 1.25-1.84 2.54v4.88h-3.6V10Z"/></svg>
        </a>
        <a href="https://www.instagram.com/telthmart/" target="_blank" rel="noreferrer" aria-label="Instagram">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5.25"/><circle cx="12" cy="12" r="4.1"/><circle className="social-dot" cx="17.8" cy="6.5" r="1"/></svg>
        </a>
        <a href="https://www.youtube.com/@TelthMart" target="_blank" rel="noreferrer" aria-label="YouTube">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path className="social-fill" d="M23 7.1a3 3 0 0 0-2.1-2.12C19.05 4.45 12 4.45 12 4.45s-7.05 0-8.9.53A3 3 0 0 0 1 7.1 31 31 0 0 0 .47 12 31 31 0 0 0 1 16.9a3 3 0 0 0 2.1 2.12c1.85.53 8.9.53 8.9.53s7.05 0 8.9-.53A3 3 0 0 0 23 16.9a31 31 0 0 0 .53-4.9A31 31 0 0 0 23 7.1Z"/><path className="social-cutout" d="m9.7 15.4 6.2-3.4-6.2-3.4v6.8Z"/></svg>
        </a>
        <a href="https://www.facebook.com/profile.php?id=61596797407932" target="_blank" rel="noreferrer" aria-label="Facebook">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path className="social-fill" d="M24 12a12 12 0 1 0-13.88 11.86v-8.39H7.08V12h3.04V9.36c0-3 1.79-4.66 4.52-4.66 1.31 0 2.68.23 2.68.23v2.95h-1.51c-1.49 0-1.95.93-1.95 1.88V12h3.32l-.53 3.47h-2.79v8.39A12 12 0 0 0 24 12Z"/></svg>
        </a>
      </nav>
      <div className="footer-bottom"><a href="#privacy">Privacy Policy</a><a href="#faq">Frequently Asked Questions</a><span>Copyright © Telth Mart 2026</span></div>
    </div></footer>
  </div>;
}
