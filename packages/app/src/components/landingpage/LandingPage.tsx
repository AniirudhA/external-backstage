import React from "react";

export default function LandingPage() {
  return (
    <>
      <style>{`
:root {
    --primary: #2563eb;
    --primary-dark: #1d4ed8;
    --bg: #0f172a;
    --text: #f8fafc;
    --muted: #94a3b8;
    --card: #1e293b;
    --border: #334155;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Inter, system-ui, sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.6;
}

header {
    position: sticky;
    top: 0;
    backdrop-filter: blur(10px);
    background: rgba(15,23,42,0.9);
    border-bottom: 1px solid rgba(255,255,255,0.05);
    z-index: 100;
    padding: 0 2rem;
}

.navbar {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    padding: 1rem 0;
}

.logo {
    font-size: 1.4rem;
    font-weight: 700;
    justify-self: start;
}

.nav-links {
    display: flex;
    gap: 2rem;
    justify-self: center;
}

.nav-links a {
    color: var(--muted);
    text-decoration: none;
    transition: 0.3s;
}

.nav-links a:hover {
    color: white;
}

.signin-btn {
    justify-self: end;
    color: white;
    text-decoration: none;
    padding: .7rem 1rem;
    border: 1px solid var(--border);
    border-radius: 8px;
}

.hero {
    padding: 7rem 0;
    text-align: center;
}

.hero h1 {
    font-size: clamp(2.5rem, 6vw, 5rem);
    line-height: 1.1;
    margin: 1rem 0;
}

.hero p {
    max-width: 700px;
    margin: auto;
    color: var(--muted);
    font-size: 1.15rem;
}

.badge {
    display: inline-block;
    background: rgba(37,99,235,.15);
    color: #93c5fd;
    border: 1px solid rgba(37,99,235,.4);
    padding: .5rem 1rem;
    border-radius: 999px;
}

.hero-buttons {
    margin-top: 2rem;
    display: flex;
    justify-content: center;
    gap: 1rem;
    flex-wrap: wrap;
}

.btn-primary {
    background: var(--primary);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 10px;
    text-decoration: none;
    font-weight: 600;
}

.btn-primary:hover {
    background: var(--primary-dark);
}

.btn-secondary {
    border: 1px solid var(--border);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 10px;
    text-decoration: none;
}

.container {
    width: min(1500px, 120%);
    margin: auto;
}

.stats {
    padding: 1.5rem 0 3rem;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
}

.stat {
    background: var(--card);
    border: 1px solid var(--border);
    padding: 1.2rem;
    text-align: center;
    border-radius: 12px;
}

.stat h3 {
    font-size: 2rem;
    color: #60a5fa;
}

section {
    padding: 5rem 0;
}

.section-title {
    text-align: center;
    margin-bottom: 3rem;
}

.section-title h2 {
    font-size: 2.5rem;
}

.section-title p {
    color: var(--muted);
}

.features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(300px,1fr));
    gap: 1.5rem;
}

.feature-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 1.75rem;
}

.pricing-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(280px,1fr));
    gap: 1.5rem;
}

.price-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 2rem;
}

.price-card.popular {
    border: 2px solid var(--primary);
    transform: scale(1.03);
}

.steps {
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(250px,1fr));
    gap: 1.5rem;
}

.step {
    background: var(--card);
    border-radius: 16px;
    padding: 2rem;
    border: 1px solid var(--border);
}

.step-number {
    width: 45px;
    height: 45px;
    background: var(--primary);
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    font-weight: bold;
    margin-bottom: 1rem;
}

.cta {
    text-align: center;
    padding: 6rem 0;
}

.cta h2 {
    font-size: 3rem;
    margin-bottom: 1rem;
}

.cta p {
    color: var(--muted);
    margin-bottom: 2rem;
}

footer {
    border-top: 1px solid rgba(255,255,255,.08);
    padding: 2rem 0;
}

.footer-content {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
}

.footer-links a {
    margin-left: 1.5rem;
    color: var(--muted);
    text-decoration: none;
}

@media(max-width:768px) {
    .nav-links { display: none; }
    .stats-grid { grid-template-columns: 1fr; }
    .footer-content { flex-direction: column; text-align: center; }
    .footer-links a { margin: 0 .75rem; }
}
      `}</style>

      {/* HEADER */}
      <header>
        <div className="navbar">
          <div className="logo">Taomish SRE</div>

          <nav className="nav-links">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#docs">Docs</a>
          </nav>

          <a href="/signin" target="_top" className="signin-btn">
            Sign in
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="badge">SRE as a Service</div>

          <h1>
            Reliability engineering,
            <br />
            managed for your team
          </h1>

          <p>
            Get enterprise-grade SRE practices — SLO monitoring, incident
            management, and platform observability — without building the team
            from scratch.
          </p>

          <div className="hero-buttons">
            <a href="#how-it-works" className="btn-secondary">
              See how it works ↓
            </a>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat">
              <h3>99.9%</h3>
              <p>Platform uptime SLA</p>
            </div>
            <div className="stat">
              <h3>&lt;15 min</h3>
              <p>Mean time to alert</p>
            </div>
            <div className="stat">
              <h3>24 / 7</h3>
              <p>Incident coverage</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features">
        <div className="container">
          <div className="section-title">
            <h2>Everything your team needs to ship reliably</h2>
            <p>
              Your dedicated SRE portal gives your engineers a single pane of
              glass.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <h3>SLO Dashboards</h3>
              <p>Grafana dashboards and error budgets.</p>
            </div>
            <div className="feature-card">
              <h3>Incident Management</h3>
              <p>PagerDuty escalation + postmortems.</p>
            </div>
            <div className="feature-card">
              <h3>Secrets Management</h3>
              <p>Vault-based secure credentials.</p>
            </div>
            <div className="feature-card">
              <h3>GitOps Deployments</h3>
              <p>ArgoCD rollbacks and deployments.</p>
            </div>
            <div className="feature-card">
              <h3>Vulnerability Tracking</h3>
              <p>CVE monitoring and remediation.</p>
            </div>
            <div className="feature-card">
              <h3>Team Management</h3>
              <p>Role-based access control.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing">
        <div className="container">
          <div className="section-title">
            <h2>Pick the right SLA for your team</h2>
            <p>All tiers include portal access and onboarding support.</p>
          </div>

          <div className="pricing-grid">
            <div className="price-card">
              <h3>Bronze</h3>
              <p>Small teams</p>
            </div>

            <div className="price-card popular">
              <h3>Silver</h3>
              <p>Production workloads</p>
            </div>

            <div className="price-card">
              <h3>Gold</h3>
              <p>Enterprise uptime</p>
            </div>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section id="how-it-works">
        <div className="container">
          <div className="section-title">
            <h2>Up and running in 4 steps</h2>
          </div>

          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Request Access</h3>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Admin Review</h3>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Get Credentials</h3>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Onboard Team</h3>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <h2>Ready to get started?</h2>
          <p>Request access today.</p>
          <a href="/signup" target="_top" className="btn-primary">
            Request Access →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container footer-content">
          <p>© 2026 Taomish Technologies</p>

          <div className="footer-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Support</a>
          </div>
        </div>
      </footer>
    </>
  );
}