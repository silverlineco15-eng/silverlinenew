import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useReducedMotion } from 'framer-motion';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

const team = [
  {
    id: 'will',
    name: 'Will Stockham',
    role: 'Systems, architecture, and everything that gets built',
    bio: "Will handles the technical side of every project — site structure, code quality, and the design decisions that make a site feel considered rather than assembled. If it's in the browser, Will built it.",
    image: '/will.jpg',
  },
  {
    id: 'evan',
    name: 'Evan Bridges',
    role: 'Sales, strategy, and the reason clients feel heard',
    bio: 'Evan runs the client side: the first call, the scoping conversation, the check-ins through the build. He makes sure the final site reflects what the business actually needed — not just what was easiest to build.',
    image: '/evan.jpg',
  },
];

const addOns = [
  ['Additional pages:', '$75/page'],
  ['Photo gallery:', '$100'],
  ['Blog / news section:', '$200'],
  ['SEO setup:', '$150'],
  ['Google Analytics:', '$50'],
  ['Speed and accessibility:', '$75'],
];

const baseSiteItems = [
  'Custom design and code — no templates, no page builders',
  'Up to 5 pages',
  'Mobile responsive, cross-browser tested',
  'Contact form',
  'Deployed to your own hosting account — you own it from day one',
  'Domain registered in your name',
  'One round of revisions after delivery',
];

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <SiteChrome />
    </MotionConfig>
  );
}

function SiteChrome() {
  return (
    <div className="site-shell">
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thanks" element={<Thanks />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 50);
    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });
    return () => window.removeEventListener('scroll', updateScrolled);
  }, []);

  return (
    <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <Link to="/" className="logo" aria-label="Silver Line Studios home">
        Silver Line Studios
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-logo">Silver Line Studios</p>
      <p className="footer-copy">© 2025 Silver Line Studios. All rights reserved.</p>
      <nav className="footer-links" aria-label="Footer navigation">
        <Link to="/work">Work</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </footer>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function PageReveal({ children, className = '' }) {
  const reduceMotion = useReducedMotion();
  const props = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] },
      };

  return (
    <motion.div className={className} {...props}>
      {children}
    </motion.div>
  );
}

function Home() {
  return (
    <PageReveal className="page">
      <section className="hero section-grid">
        <div className="eyebrow">Shelby, NC / Custom websites</div>
        <div className="hero-heading-block">
          <h1>The website your business deserves. Not the template it got.</h1>
        </div>
        <div className="hero-aside">
          <p>
            Silver Line builds custom, professionally coded websites for local businesses — designed
            and delivered by the people who actually built them, at a price that doesn't require a
            contract review.
          </p>
          <div className="button-row">
            <Link className="button button-primary" to="/work">
              See our work →
            </Link>
            <Link className="button button-secondary" to="/services">
              What we charge →
            </Link>
          </div>
        </div>
      </section>

      <section className="split-section section-grid">
        <p className="section-kicker">What we do</p>
        <div>
          <h2>Custom. Professional. Actually affordable.</h2>
        </div>
        <p className="measure">
          Most small businesses end up choosing between a Wix site someone cobbled together or an
          agency that charges more than their monthly rent. We're neither. We write real code,
          design real layouts, and hand over a site that looks like it cost three times what it did.
        </p>
      </section>

      <section className="stack-section">
        <div className="section-heading">
          <p className="section-kicker">Why Silver Line</p>
          <h2>Why work with us</h2>
        </div>
        <div className="reason-grid">
          <ArticleCard
            index="01"
            title="Built by hand"
            body="No page builders. No drag-and-drop. No template with your name swapped in. Every site is written from scratch for that business."
          />
          <ArticleCard
            index="02"
            title="Direct access"
            body="You work with the people building your site. Not an account manager. Not a ticketing system. Will and Evan, directly."
          />
          <ArticleCard
            index="03"
            title="Priced honestly"
            body="Flat rate, clear add-ons, no surprise invoices. Hosting goes under your own account. We don't hold it, mark it up, or charge monthly."
          />
        </div>
      </section>

      <section className="work-preview section-grid">
        <div>
          <p className="section-kicker">Work preview</p>
          <h2>Recent work</h2>
          <p className="muted">A look at what we've shipped.</p>
          <Link className="text-link" to="/work">
            See all work →
          </Link>
        </div>
        <div className="preview-cards">
          <MiniWorkCard title="More on the way." body="We're early." />
          <MiniWorkCard
            title="We'd rather show you one real thing than ten made-up ones."
            body="Check back as we ship — or better yet, be one of the first."
          />
        </div>
      </section>

      <section className="pricing-callout">
        <div>
          <p className="section-kicker">Pricing</p>
          <h2>Starting at $800.</h2>
        </div>
        <p>
          A fully custom, professionally coded website. No subscription. No template fee. No lock-in.
          See exactly what's included.
        </p>
        <Link className="button button-primary" to="/services">
          See pricing →
        </Link>
      </section>

      <BottomCta />
    </PageReveal>
  );
}

function ArticleCard({ index, title, body }) {
  return (
    <article className="article-card">
      <span>{index}</span>
      <h3>{title}</h3>
      <p>{body}</p>
    </article>
  );
}

function MiniWorkCard({ title, body }) {
  return (
    <article className="mini-work-card">
      <div className="mini-work-line" />
      <h3>{title}</h3>
      <p>{body}</p>
    </article>
  );
}

function Work() {
  return (
    <PageReveal className="page">
      <PageHeader
        label="Work"
        title="Our work."
        sub="Local businesses with better websites than they expected."
      />
      <section className="empty-work">
        <div className="empty-rule" />
        <div>
          <p className="section-kicker">Placeholder state</p>
          <h2>More on the way.</h2>
        </div>
        <p>
          We're early. We'd rather show you one real thing than ten made-up ones. Check back as we
          ship — or better yet, be one of the first.
        </p>
        <Link className="button button-primary" to="/contact">
          Work with us →
        </Link>
      </section>
    </PageReveal>
  );
}

function About() {
  const [selected, setSelected] = useState(null);
  const activeMember = team.find((member) => member.id === selected);

  useEffect(() => {
    if (!selected) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null);
    };
    document.body.classList.add('overlay-open');
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('overlay-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  return (
    <PageReveal className="page">
      <PageHeader
        label="About"
        title="Two people. One studio. No middlemen."
        sub="Silver Line is Will Stockham and Evan Bridges — based in Shelby, NC, building custom websites for local businesses that deserve better than a template."
      />

      <section className="split-section section-grid">
        <p className="section-kicker">Story</p>
        <div>
          <h2>Why we started this</h2>
        </div>
        <p className="measure">
          We kept seeing the same pattern: local businesses stuck with a Wix site someone built
          three years ago, or paying agency prices for a WordPress template with their name dropped
          in. We started Silver Line because there's a real option between those two things — and
          businesses in towns like Shelby deserve access to it.
        </p>
      </section>

      <LayoutGroup>
        <section className="team-section">
          <div className="section-heading">
            <p className="section-kicker">Team</p>
            <h2>Will and Evan, directly.</h2>
          </div>
          <div className="team-grid">
            {team.map((member) => (
              <TeamCard key={member.id} member={member} onSelect={setSelected} />
            ))}
          </div>
        </section>

        <AnimatePresence>
          {activeMember && (
            <TeamOverlay member={activeMember} onClose={() => setSelected(null)} />
          )}
        </AnimatePresence>
      </LayoutGroup>

      <section className="philosophy">
        <p className="section-kicker">Philosophy</p>
        <h2>What we believe</h2>
        <p>
          A good website shouldn't require a six-month agency engagement or a subscription that
          charges you forever to keep the lights on. It should be custom, it should be fast, and it
          should be built by someone who picks up the phone. That's the whole idea.
        </p>
      </section>
    </PageReveal>
  );
}

function TeamCard({ member, onSelect }) {
  return (
    <motion.button
      type="button"
      className="team-card"
      layoutId={`team-card-${member.id}`}
      onClick={() => onSelect(member.id)}
    >
      <span className="team-image-wrap">
        <PhotoImage member={member} layoutId={`team-photo-${member.id}`} />
      </span>
      <span className="team-card-copy">
        <span className="team-name">{member.name}</span>
        <span className="team-role">{member.role}</span>
      </span>
      <span className="team-card-action">View profile</span>
    </motion.button>
  );
}

function TeamOverlay({ member, onClose }) {
  const reduceMotion = useReducedMotion();
  const overlayMotion = reduceMotion
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
      };

  return (
    <motion.div className="team-overlay" {...overlayMotion}>
      <button className="overlay-scrim" type="button" onClick={onClose} aria-label="Close profile" />
      <motion.article className="team-expanded" layoutId={`team-card-${member.id}`}>
        <button className="close-button" type="button" onClick={onClose}>
          Close
        </button>
        <div className="expanded-image">
          <PhotoImage member={member} layoutId={`team-photo-${member.id}`} />
        </div>
        <div className="expanded-copy">
          <p className="section-kicker">Profile</p>
          <h2>{member.name}</h2>
          <p className="expanded-role">{member.role}</p>
          <p>{member.bio}</p>
        </div>
      </motion.article>
    </motion.div>
  );
}

function PhotoImage({ member, layoutId }) {
  return (
    <>
      <span className="photo-fallback" aria-hidden="true">
        {member.name
          .split(' ')
          .map((part) => part[0])
          .join('')}
      </span>
      <motion.img
        layoutId={layoutId}
        src={member.image}
        alt={`${member.name} headshot`}
        onError={(event) => event.currentTarget.classList.add('is-missing')}
      />
    </>
  );
}

function Services() {
  return (
    <PageReveal className="page">
      <PageHeader
        label="Services"
        title="What we build and what it costs."
        sub="No mystery pricing. No packages designed to upsell you. Here's exactly what you get."
      />

      <section className="pricing-detail">
        <div className="pricing-main">
          <p className="section-kicker">Base site</p>
          <h2>$800</h2>
          <ul className="line-list">
            {baseSiteItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="addons">
          <p className="section-kicker">Add-ons</p>
          <div className="addon-list">
            {addOns.map(([label, price]) => (
              <div className="addon-row" key={label}>
                <span>{label}</span>
                <strong>{price}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="info-grid">
        <article>
          <p className="section-kicker">Payment</p>
          <h2>How it works</h2>
          <p>
            50% deposit to start. 50% at launch. You never pay for work you haven't approved.
            Hosting costs go directly to your account — we set it up, you own it.
          </p>
        </article>
        <article>
          <p className="section-kicker">Domain and hosting</p>
          <p>
            We register your domain under your name and configure hosting in your account. When the
            project wraps, we transfer everything cleanly — no platform lock-in, no monthly fee to
            us, nothing held hostage.
          </p>
        </article>
      </section>

      <section className="services-cta">
        <h2>Know what you need?</h2>
        <Link className="button button-primary" to="/contact">
          Start the conversation →
        </Link>
      </section>
    </PageReveal>
  );
}

function Contact() {
  const formspreeEndpoint =
    import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/add-your-endpoint-url-here';
  const thanksUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}${window.location.pathname}#/thanks`;
  }, []);

  return (
    <PageReveal className="page">
      <section className="contact-layout">
        <div>
          <p className="section-kicker">Contact</p>
          <h1>Tell us about your business.</h1>
          <p>
            We'll take a look at your current situation, think through what makes sense, and get
            back to you within one business day. No pitch — just a real conversation.
          </p>
        </div>
        <form
          className="contact-form"
          action={formspreeEndpoint}
          method="POST"
        >
          <input type="hidden" name="_next" value={thanksUrl} />
          <label>
            <span>Name</span>
            <input type="text" name="name" autoComplete="name" required />
          </label>
          <label>
            <span>Email</span>
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            <span>Business</span>
            <input type="text" name="business" autoComplete="organization" required />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" rows="7" required />
          </label>
          <button className="button button-primary" type="submit">
            Send it
          </button>
        </form>
      </section>
    </PageReveal>
  );
}

function Thanks() {
  return (
    <PageReveal className="page">
      <section className="thanks">
        <p className="section-kicker">Thanks</p>
        <h1>Got it — we'll be in touch.</h1>
        <p>
          We'll look at what you sent and reach back out within one business day. If it's urgent,
          email us directly at <a href="mailto:hello@silverlinestudios.net">hello@silverlinestudios.net</a>.
        </p>
      </section>
    </PageReveal>
  );
}

function PageHeader({ label, title, sub }) {
  return (
    <section className="page-header section-grid">
      <p className="section-kicker">{label}</p>
      <h1>{title}</h1>
      <p>{sub}</p>
    </section>
  );
}

function BottomCta() {
  return (
    <section className="bottom-cta">
      <h2>Ready to stop being embarrassed by your website?</h2>
      <Link className="button button-primary" to="/contact">
        Let's talk →
      </Link>
    </section>
  );
}

export default App;
