import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const features = [
  {
    title: '8 Unique Businesses',
    text: 'Launch lemonade stands, sneaker shops, game studios, food trucks, and more.',
    stat: '08',
  },
  {
    title: '4 Interactive Mini-Games',
    text: 'Negotiate deals, make ads, trade stocks, and solve surprise crises.',
    stat: '04',
  },
  {
    title: 'AI Mentors',
    text: 'Friendly guides help kids think through business choices with confidence.',
    stat: 'AI',
  },
  {
    title: 'Daily Quests',
    text: 'Bite-size missions build smart habits around money, planning, and leadership.',
    stat: '24h',
  },
  {
    title: 'Earnable Badges',
    text: 'Celebrate progress with badges for teamwork, strategy, creativity, and grit.',
    stat: 'XP',
  },
];

const steps = [
  ['01', 'Pick a Business', 'Choose a starter venture and set your first CEO goal.'],
  ['02', 'Serve Customers & Earn', 'Play fast missions, make tradeoffs, and collect profits.'],
  ['03', 'Level Up & Learn', 'Unlock lessons, badges, and bigger business challenges.'],
];

const previews = [
  {
    title: 'CEO Dashboard',
    balance: '$2,450',
    chips: ['Daily Quest', 'Profit Up', 'Mentor Ready'],
    bars: [78, 52, 91],
  },
  {
    title: 'Business Tab',
    balance: '8 Shops',
    chips: ['Sneaker Lab', 'Food Truck', 'Game Studio'],
    bars: [64, 84, 48],
  },
  {
    title: 'Academy',
    balance: 'Level 12',
    chips: ['Cash Flow', 'Leadership', 'Branding'],
    bars: [86, 72, 60],
  },
];

const testimonials = [
  {
    quote: 'I learned how to price my cupcake stand and still make a profit.',
    name: 'Maya, 9',
  },
  {
    quote: 'My son now explains opportunity cost at dinner. It is wild and wonderful.',
    name: 'Jordan, parent',
  },
  {
    quote: 'Crisis Mode taught me to stay calm and pick the best option.',
    name: 'Leo, 14',
  },
];

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

function StoreButtons({ compact = false }) {
  return (
    <div className={`store-buttons ${compact ? 'store-buttons--compact' : ''}`}>
      <a href="#" aria-label="Download Mini CEO Kids 2.0 on the App Store">
        <span>Download on the</span>
        App Store
      </a>
      <a href="#" aria-label="Get Mini CEO Kids 2.0 on Google Play">
        <span>Get it on</span>
        Google Play
      </a>
    </div>
  );
}

function PhonePreview({ preview }) {
  return (
    <article className="phone" data-reveal>
      <div className="phone__speaker" />
      <div className="phone__screen">
        <div className="app-topline">
          <span>Mini CEO</span>
          <strong>{preview.balance}</strong>
        </div>
        <h3>{preview.title}</h3>
        <div className="coin-orbit">
          <span />
          <span />
          <span />
        </div>
        <div className="preview-list">
          {preview.chips.map((chip, index) => (
            <div className="preview-row" key={chip}>
              <span>{chip}</span>
              <i style={{ '--fill': `${preview.bars[index]}%` }} />
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function App() {
  useReveal();

  return (
    <main>
      <section className="hero" id="top">
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#top">
            <span>MC</span>
            Mini CEO Kids 2.0
          </a>
          <div className="nav__links">
            <a href="#features">Features</a>
            <a href="#preview">Preview</a>
            <a href="#download">Download</a>
          </div>
        </nav>

        <div className="hero__content">
          <div className="hero__copy" data-reveal>
            <p className="eyebrow">Gamified entrepreneurship for ages 6-16</p>
            <h1>Mini CEO Kids 2.0</h1>
            <p className="tagline">Build Your Empire. One Decision at a Time.</p>
            <p className="hero__text">
              A mobile business adventure where kids run real-world ventures, serve customers,
              manage money, and learn leadership through fast, rewarding gameplay.
            </p>
            <StoreButtons />
          </div>

          <div className="hero__art" data-reveal>
            <div className="hero__halo" />
            <img src="/assets/mascot-ceo.png" alt="Cartoon kid CEO mascot wearing a crown" />
          </div>
        </div>
      </section>

      <section className="section how" id="how">
        <div className="section__intro" data-reveal>
          <p className="eyebrow">How it works</p>
          <h2>Three moves from kid to CEO.</h2>
        </div>
        <div className="steps">
          {steps.map(([number, title, text]) => (
            <article className="step" key={title} data-reveal>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section features" id="features">
        <div className="section__intro" data-reveal>
          <p className="eyebrow">Features showcase</p>
          <h2>Every tap teaches a CEO skill.</h2>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title} data-reveal>
              <span>{feature.stat}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section age">
        <div className="section__intro" data-reveal>
          <p className="eyebrow">Age groups</p>
          <h2>Built for young founders at every stage.</h2>
        </div>
        <div className="age-grid">
          <article data-reveal>
            <span>Ages 6-12</span>
            <h3>Guided Play</h3>
            <p>Simple choices, visual rewards, and parent-friendly pacing for early learners.</p>
          </article>
          <article data-reveal>
            <span>Ages 13-16</span>
            <h3>Independent Play</h3>
            <p>Deeper strategy, tougher scenarios, and leadership challenges for teens.</p>
          </article>
        </div>
      </section>

      <section className="section preview" id="preview">
        <div className="section__intro" data-reveal>
          <p className="eyebrow">Screenshots preview</p>
          <h2>Mockup screens from the CEO command center.</h2>
        </div>
        <div className="phones">
          {previews.map((preview) => (
            <PhonePreview preview={preview} key={preview.title} />
          ))}
        </div>
      </section>

      <section className="section testimonials">
        <div className="section__intro" data-reveal>
          <p className="eyebrow">Testimonials</p>
          <h2>Learning outcomes kids can feel.</h2>
        </div>
        <div className="quote-grid">
          {testimonials.map((item) => (
            <figure key={item.name} data-reveal>
              <blockquote>{item.quote}</blockquote>
              <figcaption>{item.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="download" id="download">
        <div className="download__copy" data-reveal>
          <p className="eyebrow">Start the empire</p>
          <h2>Turn screen time into founder time.</h2>
          <StoreButtons compact />
        </div>
        <img src="/assets/mascot-ceo.png" alt="" aria-hidden="true" data-reveal />
      </section>

      <footer>
        <a href="#">Privacy Policy</a>
        <span>Offline game - no account required</span>
        <span>© 2026 Mini CEO Kids 2.0</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
