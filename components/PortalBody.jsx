export default function PortalBody() {
  return (
    <>
      {/* ── COOKIE CONSENT ───────────────────────────────────────────────────── */}
      <div
        id="cookie-consent"
        className="cookie-consent"
        role="dialog"
        aria-modal="false"
        aria-labelledby="cookie-consent-title"
        aria-hidden="true"
        hidden
      >
        <div className="cookie-consent-inner container">
          <div className="cookie-consent-copy">
            <p id="cookie-consent-title" className="cookie-consent-heading">Cookies</p>
            <p className="cookie-consent-text">
              We use cookies and similar technologies to improve your experience, remember preferences, and understand how our site is used.
              By clicking &ldquo;Accept&rdquo;, you agree to our use of cookies as described in our approach to privacy on this site.
            </p>
          </div>
          <div className="cookie-consent-actions">
            <button type="button" className="cookie-consent-btn cookie-consent-btn--secondary" id="cookie-consent-decline" aria-label="Decline non-essential cookies">
              Decline
            </button>
            <button type="button" className="cookie-consent-btn cookie-consent-btn--primary" id="cookie-consent-accept" aria-label="Accept cookies">
              Accept
            </button>
          </div>
        </div>
      </div>
      
      {/* ── NAVBAR ──────────────────────────────────────────────────────────── */}
      <nav className="navbar" role="banner">
        <div className="container">
          <div className="nav-content">
            <a href="/" className="nav-logo" aria-label="Web Team Six">
              <img className="nav-logo-icon" src="/nav-icon.png" alt="" />
              <span className="nav-logo-text">webTeam</span>
            </a>
            <nav className="nav-links" aria-label="Primary navigation">
              <a href="#" className="nav-link is--active hover-underline-lr">Home</a>
              <a href="#" className="nav-link hover-underline-lr">About</a>
              <a href="#" className="nav-link hover-underline-lr">Careers</a>
              <a href="#" className="nav-link hover-underline-lr">News</a>
            </nav>
            <a href="#contact" className="nav-cta">Contact</a>
            <button className="nav-burger" aria-label="Toggle menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </nav>
      
      <div className="nav-mobile-menu">
        <a href="#" className="nav-mobile-link">Home</a>
        <a href="#" className="nav-mobile-link">About</a>
        <a href="#" className="nav-mobile-link">Careers</a>
        <a href="#" className="nav-mobile-link">News</a>
        <a href="#contact" className="nav-mobile-link">Contact</a>
      </div>
      
      
      {/* ── SECTION 1 — HERO (full-bleed illustration + overlaid content) ───── */}
      <section className="hero section" aria-label="Hero" data-agent="hero">
        <div className="hero-media" aria-hidden="true">
          <img
            className="hero-bg-image"
            src="/hero-illustration.png"
            alt=""
            loading="eager" />
        </div>
      
        <div className="container hero-content">
          <h1 className="h1-hero hero-headline">Grow your business with a smarter website</h1>
          <p className="hero-subheading">Dominate organic web traffic and conversion.</p>
      
          <div className="hero-bottom-row">
            <a href="#intro" className="hero-learn-more">
              Learn more
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M11 1L6 6.5L1 1" stroke="currentColor" strokeWidth="1.2"/></svg>
            </a>
      
            <a href="#contact" className="hero-news-card" aria-label="Learn more about WebOps and book a session">
              <div className="hero-news-card-overlay" aria-hidden="true"></div>
              <div className="hero-news-card-body">
                <p className="hero-news-label">Latest</p>
                <p className="hero-news-text">WebTeam ships a measurable conversion system that books more calls</p>
                <span className="hero-news-read">Learn more</span>
              </div>
              <div className="hero-news-thumb" aria-hidden="true">
                <img src="/cta_image.jpg" alt="" loading="lazy" />
              </div>
            </a>
          </div>
        </div>
      </section>
      
      
      {/* ── SECTION 2 — WORD REVEAL + SUPERNOVA ──────────────────────────────── */}
      {/*
        Structure:
        • .intro-section       = 500vh scroll distance
        • .intro-sticky        = sticky 100vh — shows the word reveal text
        • .intro-overlay-outer = absolute, sits at bottom of section
          └ .intro-overlay     = sticky 100vh — the full-vh panel that sweeps up
            └ .intro-overlay-inner  = the panel itself (clip-path driven by GSAP)
              ├ .intro-image-block  = upper image area — fills space above text
              └ .intro-text-block   = "Supernova is our answer" + specs
      */}
      <section className="section intro-section" id="intro" aria-label="Introduction" data-agent="intro">
      
        {/* Word reveal — stays stuck while words light up */}
        <div className="intro-sticky">
          <div className="intro-words">
            <h2 className="h1">
              <span className="word">WebTeam</span> <span className="word">is</span> <span className="word">a</span> <span className="word">collective</span> <span className="word">of</span> <span className="word">engineers</span> <span className="word">focused</span> <span className="word">on</span> <span className="word">one</span> <span className="word">thing:</span><br />
              <span className="word">making</span> <span className="word">websites</span> <span className="word">perform.</span><br /><br />
              <span className="word">From</span> <span className="word">experience</span> <span className="word">design</span> <span className="word">to</span> <span className="word">conversion</span> <span className="word">systems,</span> <span className="word">everything</span> <span className="word">we</span> <span className="word">build</span> <span className="word">is</span> <span className="word">engineered</span> <span className="word">to</span> <span className="word">move</span> <span className="word">visitors</span> <span className="word">toward</span> <span className="word">action.</span>
            </h2>
          </div>
        </div>
      
        {/* Supernova overlay — sweeps up from below, full 100vh */}
        <div className="intro-overlay-outer">
          <div className="intro-overlay">
            {/* clip-path is driven by GSAP from inset(100% 0 0 0) → inset(0% 0 0 0) */}
            <div className="intro-overlay-inner">
              <div className="intro-text-block">
                <div className="container">
                  <h2 className="h1 mb-4">We build sales-engineered websites.</h2>
                  <p className="p-l mb-3" style={{ maxWidth: '42ch', color: 'var(--black-3)' }}>Most websites are built to look good.</p>
                  <p className="p-l mb-4" style={{ maxWidth: '42ch', color: 'var(--black-5)', fontWeight: '500' }}>Ours are built to perform.</p>
                  <p className="p-l mb-4" style={{ maxWidth: '48ch', color: 'var(--black-3)' }}>Every element—from structure to interaction—is designed to guide visitors, surface intent, and convert attention into action.</p>
                  <div className="intro-specs-grid">
                    <div className="intro-spec-item">
                      <p className="h4">Purpose-built</p>
                      <p className="p-s" style={{ color: 'var(--black-3)' }}>Every page earns its place in the path to revenue.</p>
                    </div>
                    <div className="intro-spec-item">
                      <p className="h4">Intent-aware</p>
                      <p className="p-s" style={{ color: 'var(--black-3)' }}>Structure and UX surface who’s ready—and what to do next.</p>
                    </div>
                    <div className="intro-spec-item">
                      <p className="h4">Conversion-led</p>
                      <p className="p-s" style={{ color: 'var(--black-3)' }}>Measured moves from attention to booked calls and revenue.</p>
                    </div>
                  </div>
                </div>
              </div>
      
              <div className="intro-video-block" aria-label="Product demo video">
                <video
                  className="intro-demo-video"
                  src="/intro-product-demo.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="auto"></video>
              </div>
            </div>
          </div>
        </div>
      
      </section>
      
      
      {/* ── SECTION 3 — STP SCROLL-STICKY ────────────────────────────────────── */}
      {/*
        Structure: section is 400vh. Inner sticky wrapper is 100vh.
        Left col: tab accordion — one opens at a time, scroll-driven.
        Right col: stacked panels, each sweeps up via clip-path (same as Supernova reveal).
      */}
      <section className="section stp-section" aria-label="The Formula for Web Profit" data-agent="how-it-works">
        <div className="stp-sticky-wrapper">
      
          {/* LEFT — tab list */}
          <div className="stp-left">
            <div className="stp-header">
              <h2 className="h1" style={{ color: '#fff', marginBottom: 'var(--sp-7)' }}>The Formula for Web Profit</h2>
            </div>
            <div className="stp-tabs" role="tablist">
      
              <div className="stp-tab-item is--active" role="tab">
                <h3 className="h4">1. Measurable</h3>
                <div className="stp-tab-body">
                  <p className="p-m">Every interaction is tracked.<br />You don’t guess what’s working—you know.</p>
                </div>
              </div>
      
              <div className="stp-tab-item" role="tab">
                <h3 className="h4">2. Memorable</h3>
                <div className="stp-tab-body">
                  <p className="p-m">Clear, structured experiences that stick.<br />Not just seen—understood.</p>
                </div>
              </div>
      
              <div className="stp-tab-item" role="tab">
                <h3 className="h4">3. Magnetic</h3>
                <div className="stp-tab-body">
                  <p className="p-m">Built to pull visitors forward.<br />Toward action, not away from it.</p>
                </div>
              </div>
      
            </div>
          </div>
      
          {/* RIGHT — stacked panels, clip-path reveals */}
          <div className="stp-right">
            <div className="stp-panel" style={{ clipPath: 'inset(0% 0 0 0)' }}>
              <div className="stp-panel-ph" style={{ background: '#0f1520' }}>
                <video
                  className="stp-panel-video"
                  src="/stp-measurable.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden="true"></video>
              </div>
            </div>
            <div className="stp-panel" style={{ clipPath: 'inset(100% 0 0 0)' }}>
              <div className="stp-panel-ph" style={{ background: '#150f20' }}>
                <video
                  className="stp-panel-video"
                  src="/stp-video-2.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden="true"></video>
              </div>
            </div>
            <div className="stp-panel" style={{ clipPath: 'inset(100% 0 0 0)' }}>
              <div className="stp-panel-ph" style={{ background: '#0f2015' }}>
                <video
                  className="stp-panel-video"
                  src="/stp-video-3.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden="true"></video>
              </div>
            </div>
          </div>
      
        </div>
      </section>
      
      
      {/* ── SECTION 4 — MISSION CARDS ────────────────────────────────────────── */}
      <section className="section mission-section" aria-label="Mission applications">
        <div className="mission-inner">
          <div className="mission-left">
            <div className="mission-words mb-4">
              <h2 className="h1">We don’t just build websites. We build the system around them.</h2>
            </div>
            <p className="p-m">Coverage of the entire funnel—not a menu of disconnected services.</p>
          </div>
          <div className="mission-cards">
            <article className="mission-card">
              <img className="mission-card-img" src="/mission-14.png" alt="" aria-hidden="true" />
              <div className="mission-card-bg" aria-hidden="true"></div>
              <div className="mission-card-content">
                <h3 className="h3">Pre-Traffic</h3>
                <p className="p-m">Search, visibility, and discovery.<br />Making sure the right people arrive.</p>
              </div>
            </article>
            <article className="mission-card">
              <img className="mission-card-img" src="/mission-15.png" alt="" aria-hidden="true" />
              <div className="mission-card-bg" aria-hidden="true"></div>
              <div className="mission-card-content">
                <h3 className="h3">Post-Click</h3>
                <p className="p-m">Experience, interaction, and conversion.<br />What happens when they land.</p>
              </div>
            </article>
            <article className="mission-card">
              <img className="mission-card-img" src="/mission-16.png" alt="" aria-hidden="true" />
              <div className="mission-card-bg" aria-hidden="true"></div>
              <div className="mission-card-content">
                <h3 className="h3">Post-Conversion</h3>
                <p className="p-m">CRM, follow-ups, and sequences.<br />Turning interest into revenue.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      
      
      {/* ── SECTION 5 — CAPABILITIES (commented out) ─────────────────────────── */}
      {/*
      <section className="section capabilities-section" aria-label="Supernova capabilities">
        <div className="capabilities-inner">
          <div className="capabilities-header anim-fade-up">
            <h2 className="h1">Hyper-flexible.<br />Mission-adaptable. Payload-ready.</h2>
            <p className="p-m" style={{ marginTop: 'var(--sp-3)', maxWidth: '36ch' }}>
              Supernova does more than move — it enables. No matter the payload, it delivers the maneuverability to take it further.
            </p>
          </div>
          <div className="capabilities-layout">
            <div className="tab-list-white" role="tablist">
              <div className="tab-item-white is--active" role="tab">
                <h3 className="h4">Position and Persist</h3>
                <div className="tab-body">
                  <ul className="description-list">
                    <li>Autonomous station-keeping and on-orbit taskability</li>
                    <li>Rapid repositioning across LEO, GEO, MEO, and Cislunar</li>
                    <li>Tactical repositioning in mins or hours, not weeks</li>
                    <li>Tactical GEO belt adjustments</li>
                    <li>Persistent presence in high-value orbital corridors</li>
                  </ul>
                </div>
              </div>
              <div className="tab-item-white" role="tab">
                <h3 className="h4">Rendezvous and Service</h3>
                <div className="tab-body">
                  <ul className="description-list">
                    <li>Proximity operations and inspections</li>
                    <li>Dynamic threat monitoring or anomaly response</li>
                    <li>Event-driven retasking and precision orbital path control</li>
                    <li>ISR support missions (non-kinetic)</li>
                    <li>Support for coalition comms or sensing packages</li>
                    <li>Multi-mission cycles from a single vehicle</li>
                  </ul>
                </div>
              </div>
              <div className="tab-item-white" role="tab">
                <h3 className="h4">Deliver and Deploy</h3>
                <div className="tab-body">
                  <ul className="description-list">
                    <li>Point-to-point payload transport and deployment</li>
                    <li>On-demand delivery to new orbital regimes</li>
                    <li>Software-defined payload swaps, flexibility up to hours before launch</li>
                    <li>Post-deployment repositioning for follow-on support</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="cap-video-ph" aria-label="Capability video placeholder">[VIDEO PLACEHOLDER]</div>
          </div>
        </div>
      </section>
      */}
      
      
      {/* ── SECTION 6 — TEAM & ROADMAP ────────────────────────────────────────── */}
      <section className="section team-section" aria-label="Team and roadmap">
        <div className="team-inner">
          <div className="team-intro">
            <p className="p-l">Most businesses focus on getting traffic.<br /><br />We focus on what happens after.<br /><br />Because that’s where the money is made.</p>
          </div>
          <div className="facility-stat">
            <p className="p-m">Operating a WebOps studio in Washington, where we stress-test journeys, validate conversion paths, and iterate until visitors take action.</p>
          </div>
          <div className="roadmap">
            <div className="roadmap-item">
              <div className="roadmap-dot"></div>
              <p className="roadmap-date">Stage I</p>
              <p className="roadmap-title">Post-Click Audit</p>
              <p className="roadmap-desc">Map what happens after the click, surface the real drop-offs, and deliver a prioritized conversion plan built around booked calls.</p>
            </div>
            <div className="roadmap-item">
              <div className="roadmap-dot"></div>
              <p className="roadmap-date">Stage II</p>
              <p className="roadmap-title">Sales-Engineered Build</p>
              <p className="roadmap-desc">Design and implement the experiences that guide intent—structure, interaction, copy, and tracking wired for outcomes.</p>
            </div>
            <div className="roadmap-item">
              <div className="roadmap-dot"></div>
              <p className="roadmap-date">Stage III</p>
              <p className="roadmap-title">Conversion System Launch</p>
              <p className="roadmap-desc">Deploy your full WebOps system with reporting and experiments—turn attention into action, then action into revenue.</p>
            </div>
            <div className="roadmap-item">
              <div className="roadmap-dot"></div>
              <p className="roadmap-date">Stage IV</p>
              <p className="roadmap-title">Continuous Optimization</p>
              <p className="roadmap-desc">Scale what works across pages and campaigns, tighten the funnel, and keep improving the performance of every visitor.</p>
            </div>
          </div>
        </div>
      </section>
      
      
      {/* ── SECTION 7 — CTA ───────────────────────────────────────────────────── */}
      <section className="section cta-section" id="contact" aria-label="Contact" data-agent="contact-cta">
        <div className="cta-bg-placeholder" aria-hidden="true"></div>
        <div className="cta-inner">
          <h2 className="h1">Your website is already getting attention. The question is—what is it doing with it?</h2>
          <p className="p-l mb-5" style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '36ch' }}>Let’s rebuild it properly. Book a WebOps session and we’ll audit what happens after the click, map your own WebOps flow, and show you the highest‑leverage changes to make first.</p>
          <a href="https://app.apollo.io/#/meet/wale_omotayo_657/15-min-1" className="cta-button">Start WebOps for your site</a>
        </div>
      </section>
      
      
      {/* ── SECTION 8 — NEWS ──────────────────────────────────────────────────── */}
      <section className="section news-section" aria-label="News">
        <div className="news-inner">
          <div className="news-header">
            <h2 className="h3">WebOps in the News</h2>
            <a href="#" className="arrow-link is--black">All news</a>
          </div>
          <div className="news-cards">
            <article className="news-card">
              <p className="news-card-date">Dec 10, 2025</p>
              <h3 className="news-card-title">WebTeam ships a measurable conversion system that books more calls</h3>
              <a href="#" className="news-card-link">Read more</a>
            </article>
            <article className="news-card">
              <p className="news-card-date">Nov 5, 2025</p>
              <h3 className="news-card-title">New WebOps testing framework improves intent matching across landing pages</h3>
              <a href="#" className="news-card-link">Read more</a>
            </article>
            <article className="news-card">
              <p className="news-card-date">Sep 30, 2025</p>
              <h3 className="news-card-title">WebOps studio expands performance-first builds for teams ready to grow</h3>
              <a href="#" className="news-card-link">Read more</a>
            </article>
          </div>
        </div>
      </section>
      
      
      {/* ── SECTION 9 — CAREERS ───────────────────────────────────────────────── */}
      <section className="section careers-section" aria-label="Careers">
        <div className="careers-inner">
          <div className="careers-header">
            <h2 className="h3">Join the team</h2>
            <a href="#" className="arrow-link is--black">See all jobs</a>
          </div>
          <ul className="careers-list">
            <li className="career-item">
              <span className="career-title">Web Performance Systems Engineer</span>
              <span className="career-dept">WebOps Engineering</span>
              <span className="career-loc">Bothell, WA</span>
              <span className="career-type">Full-time</span>
            </li>
            <li className="career-item">
              <span className="career-title">Conversion Testing Analyst</span>
              <span className="career-dept">WebOps Engineering</span>
              <span className="career-loc">Bothell, WA</span>
              <span className="career-type">Full-time</span>
            </li>
            <li className="career-item">
              <span className="career-title">WebOps Experience Architect</span>
              <span className="career-dept">WebOps Engineering</span>
              <span className="career-loc">Bothell, WA</span>
              <span className="career-type">Full-time</span>
            </li>
          </ul>
        </div>
      </section>
      
      
      {/* ── FOOTER ────────────────────────────────────────────────────────────── */}
      <footer className="footer" role="contentinfo">
        <div className="footer-inner">
          <a href="/" className="footer-logo" aria-label="Web Team Six">
            <img className="nav-logo-icon" src="/nav-icon.png" alt="" />
            <span className="nav-logo-text">webTeam</span>
          </a>
          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#" className="footer-link">Home</a>
            <a href="#" className="footer-link">About</a>
            <a href="#" className="footer-link">Careers</a>
            <a href="#" className="footer-link">News</a>
            <a href="#contact" className="footer-link">Contact</a>
          </nav>
          <a href="mailto:team@webteam.click" className="footer-contact">team@webteam.click</a>
          <p className="footer-copy">© 2025, Web Team Six</p>
        </div>
      </footer>
    </>
  );
}
