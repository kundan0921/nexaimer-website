
"use client";

import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";

function BrandMark() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="none">
        <path d="M13 12C25 1 46 5 53 19C45 13 37 13 31 17C21 23 23 36 35 41C23 43 11 35 11 24C11 19 12 15 13 12Z" fill="currentColor" />
        <path d="M9 25C13 10 28 5 40 10C29 10 19 19 20 30C21 41 31 47 42 44C29 55 9 46 9 25Z" fill="currentColor" opacity=".75" />
        <path d="M18 34C24 46 37 50 49 43C44 55 26 59 15 46C11 42 9 37 9 32" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function TechVisual() {
  return (
    <div className="tech-visual" aria-label="Nexaimer technology illustration">
      <div className="circuit circuit-one" />
      <div className="circuit circuit-two" />
      <div className="dot-pattern" />

      <div className="chip-scene">
        <div className="chip-layer chip-bottom" />
        <div className="chip-layer chip-middle" />
        <div className="chip-layer chip-top">
          <div className="chip-face">
            <BrandMark />
          </div>
        </div>
        <div className="chip-glow" />
      </div>

      <div className="stats-outline">
        <span className="outline-node node-one" />
        <span className="outline-node node-two" />
        <span className="outline-node node-three" />
        <span className="outline-node node-four" />
      </div>

      <div className="stats-card">
        <div className="stat">
          <div className="stat-number">
            <span className="currency">+</span>10
            <span className="stat-plus">+</span>
          </div>
          <p>Digital Solutions</p>
        </div>
        <div className="stat-divider" />
        <div className="stat">
          <div className="stat-number">
            24<span className="stat-plus">/7</span>
          </div>
          <p>Technology Support</p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  const handleContactSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (isSending) return;

    const formData = new FormData(form);

    const templateParams = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      company: String(formData.get("company") || "Not provided"),
      service: String(formData.get("service") || ""),
      budget: String(formData.get("budget") || "Not decided"),
      message: String(formData.get("message") || ""),
    };

    try {
      setIsSending(true);
      setSubmitStatus("");

      await emailjs.send(
        "service_kq9tgqw",
        "template_nvvz1x8",
        templateParams,
        "tv6dIe5-GN0rJpWs7"
      );

      setSubmitStatus("success");
      form.reset();
    } catch (error) {
      console.error("EmailJS submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main>
      <section className="hero-section" id="hero">
        <div className="ambient ambient-blue" />
        <div className="ambient ambient-purple" />
        <div className="ambient ambient-cyan" />

        <div className="hero-container">
          <header className="navbar">
            <a href="#hero" className="navbar-logo">
              <img src="/Nexa.png" alt="" className="logo-symbol" />
              <img src="/nexaimer%20logo.png" alt="Nexaimer" className="logo-wordmark" />
            </a>

            <nav className="nav-links">
              <a href="#about">Who We Are <span>⌄</span></a>
              <a className="nav-active" href="#services">
                What We Build <span>⌃</span>
              </a>
              <a href="#workflow">How We Work</a>
              <a href="#portfolio">Our Work</a>
            </nav>

            <a href="#contact" className="nav-cta">Book a Call</a>
          </header>

          <div className="hero-content">
            <div className="hero-copy">
              <div className="eyebrow">POWERING THE</div>

              <h1>
                Next Frontier
                <br />
                of Digital
                <br />
                Innovation
              </h1>

              <p className="hero-description">
                Nexaimer builds modern digital experiences for businesses
                and growing enterprises.
                <br />
                We deliver software, applications and technology solutions
                that move your business forward.
              </p>

              <div className="hero-actions">
                <a href="#contact" className="primary-button">
                  Book a Call
                </a>

                <a href="#services" className="explore-link">
                  <span>
                    <small>HAVE A QUESTION?</small>
                    <strong>Explore Innovation</strong>
                  </span>
                  <span className="round-arrow">↗</span>
                </a>
              </div>
            </div>

            <TechVisual />
          </div>

          <div className="client-strip">
            <span className="client-logo"><b>▰</b> NEXAIMER</span>
            <span className="client-logo"><b>✳</b> DIGITAL</span>
            <span className="client-logo"><b>⌁</b> INNOVATION</span>
            <span className="client-logo"><b>◈</b> TECHNOLOGY</span>
            <span className="client-logo"><b>▰</b> NEXAIMER</span>
            <span className="client-logo"><b>✳</b> SOLUTIONS</span>
          </div>
        </div>

        <div className="neon-divider">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="neonLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#fa397f" />
                <stop offset="35%" stopColor="#9b35ff" />
                <stop offset="65%" stopColor="#2764ff" />
                <stop offset="100%" stopColor="#11e5ed" />
              </linearGradient>
            </defs>
            <path
              d="M0 56 L350 17 L720 75 L895 31 L1070 75 L1270 17 L1440 55"
              stroke="url(#neonLine)"
              strokeWidth="3"
              fill="none"
            />
          </svg>
        </div>

        <div className="workflow-label" id="workflow">
          OUR STRATEGIC WORKFLOW
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-container">
          <div className="about-content">
            <span className="section-tag">WHO WE ARE</span>

            <h2>
              Building What&apos;s
              <br />
              <span>Next.</span> Together.
            </h2>

            <p className="about-intro">
              We are Nexaimer — a technology-driven company focused on turning
              ambitious ideas into meaningful digital experiences.
            </p>

            <p className="about-description">
              From modern websites and mobile applications to business automation
              and technology consulting, we combine creativity, engineering and
              practical thinking to help businesses move forward.
            </p>

            <a href="#contact" className="about-button">
              Get to Know Us <span>↗</span>
            </a>
          </div>

          <div className="about-highlights">
            <article className="about-highlight">
              <span className="highlight-number">01</span>
              <div className="highlight-icon">✦</div>
              <h3>Innovation First</h3>
              <p>Exploring smarter ways to solve real business challenges.</p>
            </article>

            <article className="about-highlight">
              <span className="highlight-number">02</span>
              <div className="highlight-icon">⌘</div>
              <h3>Technology Driven</h3>
              <p>Using modern technologies to create practical solutions.</p>
            </article>

            <article className="about-highlight">
              <span className="highlight-number">03</span>
              <div className="highlight-icon">◇</div>
              <h3>Client Focused</h3>
              <p>Keeping business goals and user needs at the centre.</p>
            </article>

            <article className="about-highlight">
              <span className="highlight-number">04</span>
              <div className="highlight-icon">↗</div>
              <h3>Built for Growth</h3>
              <p>Creating digital foundations that can evolve with your business.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="services-container">
          <div className="services-heading">
            <span className="section-tag">WHAT WE BUILD</span>

            <h2>
              Technology That
              <br />
              <span>Moves You Forward.</span>
            </h2>

            <p>
              From powerful websites to intelligent digital solutions,
              we help businesses transform ideas into reality.
            </p>
          </div>

          <div className="services-grid">
            <article className="service-card">
              <div className="service-top">
                <span className="service-index">01 / 10</span>
                <span className="service-symbol">⌘</span>
              </div>

              <div className="service-icon">
                <svg viewBox="0 0 64 64" fill="none">
                  <rect x="7" y="10" width="50" height="36" rx="5" stroke="currentColor" strokeWidth="2" />
                  <path d="M7 20H57M18 15H19M24 15H25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M23 30L17 35L23 40M41 30L47 35L41 40M36 28L29 42" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M24 53H40M32 46V53" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>

              <h3>Web Development</h3>
              <p>
                Modern, responsive and high-performance websites designed
                to strengthen your digital presence and grow your business.
              </p>

              <div className="service-tags">
                <span>Next.js</span>
                <span>React</span>
                <span>Node.js</span>
              </div>

              <a href="#contact" className="service-link">
                Explore Service <span>↗</span>
              </a>
            </article>

            <article className="service-card">
              <div className="service-top">
                <span className="service-index">02 / 10</span>
                <span className="service-symbol">◇</span>
              </div>

              <div className="service-icon">
                <svg viewBox="0 0 64 64" fill="none">
                  <rect x="19" y="5" width="26" height="54" rx="6" stroke="currentColor" strokeWidth="2.5" />
                  <path d="M27 11H37M28 51H36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M27 28L32 23L37 28M32 23V40M27 35L32 40L37 35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <h3>App Development</h3>
              <p>
                User-friendly mobile and web applications built to simplify
                workflows and deliver seamless digital experiences.
              </p>

              <div className="service-tags">
                <span>React Native</span>
                <span>Expo</span>
                <span>APIs</span>
              </div>

              <a href="#contact" className="service-link">
                Explore Service <span>↗</span>
              </a>
            </article>

            <article className="service-card">
              <div className="service-top">
                <span className="service-index">03 / 10</span>
                <span className="service-symbol">✳</span>
              </div>

              <div className="service-icon">
                <svg viewBox="0 0 64 64" fill="none">
                  <circle cx="32" cy="32" r="23" stroke="currentColor" strokeWidth="2" />
                  <circle cx="32" cy="32" r="11" stroke="currentColor" strokeWidth="2" />
                  <path d="M32 4V15M32 49V60M4 32H15M49 32H60M12 12L20 20M44 44L52 52M52 12L44 20M20 44L12 52" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="32" cy="32" r="4" fill="currentColor" />
                </svg>
              </div>

              <h3>Digital Solutions</h3>
              <p>
                Smart online services, automation and technology-driven
                solutions that improve business operations and efficiency.
              </p>

              <div className="service-tags">
                <span>Automation</span>
                <span>Integration</span>
                <span>Cloud</span>
              </div>

              <a href="#contact" className="service-link">
                Explore Service <span>↗</span>
              </a>
            </article>

            <article className="service-card">
              <div className="service-top">
                <span className="service-index">04 / 10</span>
                <span className="service-symbol">◈</span>
              </div>

              <div className="service-icon">
                <svg viewBox="0 0 64 64" fill="none">
                  <rect x="8" y="9" width="48" height="46" rx="7" stroke="currentColor" strokeWidth="2" />
                  <path d="M8 22H56M20 9V22M44 9V22" stroke="currentColor" strokeWidth="2" />
                  <path d="M20 33H44M20 42H37M20 50H32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="46" cy="43" r="7" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>

              <h3>ServiceNow Solutions</h3>
              <p>
                ServiceNow platform solutions, workflow improvements and
                enterprise service management for modern businesses.
              </p>

              <div className="service-tags">
                <span>ITSM</span>
                <span>CMDB</span>
                <span>Workflows</span>
              </div>

              <a href="#contact" className="service-link">
                Explore Service <span>↗</span>
              </a>
            </article>

            <article className="service-card">
              <div className="service-top">
                <span className="service-index">05 / 10</span>
                <span className="service-symbol">⚙</span>
              </div>

              <div className="service-icon">
                <span className="service-icon-text">⚙</span>
              </div>

              <h3>Business Process Automation</h3>
              <p>
                Streamline repetitive tasks, automate business workflows
                and improve operational efficiency with intelligent
                automation solutions.
              </p>

              <div className="service-tags">
                <span>Workflow Automation</span>
                <span>Integration</span>
                <span>Efficiency</span>
              </div>

              <a href="#contact" className="service-link">
                Explore Service <span>↗</span>
              </a>
            </article>

            <article className="service-card">
              <div className="service-top">
                <span className="service-index">06 / 10</span>
                <span className="service-symbol">₹</span>
              </div>

              <div className="service-icon">
                <span className="service-icon-text">₹</span>
              </div>

              <h3>Finance & Business Support</h3>
              <p>
                Practical finance and business support services to help
                manage operations, organize financial processes and
                support business growth.
              </p>

              <div className="service-tags">
                <span>Finance Support</span>
                <span>Business Operations</span>
                <span>Planning</span>
              </div>

              <a href="#contact" className="service-link">
                Explore Service <span>↗</span>
              </a>
            </article>

            <article className="service-card">
              <div className="service-top">
                <span className="service-index">07 / 10</span>
                <span className="service-symbol">⌘</span>
              </div>

              <div className="service-icon">
                <span className="service-icon-text">⌘</span>
              </div>

              <h3>IT Consulting</h3>
              <p>
                Technology guidance, IT strategy and practical consulting
                to help businesses choose the right tools, systems and
                digital infrastructure.
              </p>

              <div className="service-tags">
                <span>IT Strategy</span>
                <span>Technology</span>
                <span>Consulting</span>
              </div>

              <a href="#contact" className="service-link">
                Explore Service <span>↗</span>
              </a>
            </article>

            <article className="service-card">
              <div className="service-top">
                <span className="service-index">08 / 10</span>
                <span className="service-symbol">{"</>"}</span>
              </div>

              <div className="service-icon">
                <span className="service-icon-text">{"</>"}</span>
              </div>

              <h3>Software Development</h3>
              <p>
                Custom software, business applications and scalable
                digital platforms designed around your unique
                business requirements.
              </p>

              <div className="service-tags">
                <span>Custom Software</span>
                <span>APIs</span>
                <span>Databases</span>
              </div>

              <a href="#contact" className="service-link">
                Explore Service <span>↗</span>
              </a>
            </article>

            <article className="service-card">
              <div className="service-top">
                <span className="service-index">09 / 10</span>
                <span className="service-symbol">▶</span>
              </div>

              <div className="service-icon">
                <span className="service-icon-text">▶</span>
              </div>

              <h3>Video Editing</h3>
              <p>
                Professional video editing for promotional content,
                social media, brand storytelling and engaging
                digital campaigns.
              </p>

              <div className="service-tags">
                <span>Video Editing</span>
                <span>Reels</span>
                <span>Promotional Videos</span>
              </div>

              <a href="#contact" className="service-link">
                Explore Service <span>↗</span>
              </a>
            </article>

            <article className="service-card">
              <div className="service-top">
                <span className="service-index">10 / 10</span>
                <span className="service-symbol">✳</span>
              </div>

              <div className="service-icon">
                <span className="service-icon-text">✳</span>
              </div>

              <h3>Graphic Design</h3>
              <p>
                Creative visual designs, brand identities, marketing
                graphics and digital creatives that make your
                brand stand out.
              </p>

              <div className="service-tags">
                <span>Branding</span>
                <span>Social Media</span>
                <span>Creative Design</span>
              </div>

              <a href="#contact" className="service-link">
                Explore Service <span>↗</span>
              </a>
            </article>
          </div>

          <div className="services-bottom">
            <p>HAVE A UNIQUE PROJECT IN MIND?</p>

            <a href="#contact">
              Let&apos;s Build Something Together <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="portfolio-section" id="portfolio">
        <div className="portfolio-container">
          <div className="portfolio-heading">
            <div>
              <span className="section-tag">OUR PORTFOLIO</span>
              <h2>
                Ideas Into <span>Impact.</span>
              </h2>
            </div>

            <p>
              A look at the digital products and experiences we build to solve
              real-world problems.
            </p>
          </div>

          <div className="portfolio-grid">
            <article className="portfolio-card">
              <div className="portfolio-preview pdf-preview">
                <div className="preview-topbar">
                  <span className="preview-brand">NEXAIMER</span>
                  <span className="preview-menu">TOOLS</span>
                </div>

                <div className="pdf-preview-content">
                  <span className="preview-eyebrow">FREE ONLINE PDF TOOLS</span>
                  <h3>Make PDFs<br />Work for You.</h3>
                  <div className="pdf-tool-icons">
                    <span>Merge</span>
                    <span>Split</span>
                    <span>Compress</span>
                    <span>Convert</span>
                  </div>
                </div>
                <span className="preview-number">01</span>
              </div>

              <div className="portfolio-info">
                <div className="portfolio-meta">
                  <span>IN-HOUSE PRODUCT</span>
                  <span>2026</span>
                </div>
                <h3>Nexaimer PDF Tools</h3>
                <p>
                  A collection of browser-based PDF utilities designed to make
                  everyday document tasks simple and accessible.
                </p>
                <div className="portfolio-tags">
                  <span>Next.js</span>
                  <span>TypeScript</span>
                  <span>PDF Processing</span>
                </div>
                <a
                  className="portfolio-link"
                  href="https://tools.nexaimer.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Live Project <span>↗</span>
                </a>
              </div>
            </article>

            <article className="portfolio-card">
              <div className="portfolio-preview lendswift-preview">
                <div className="preview-topbar">
                  <span className="preview-brand">LENDSWIFT</span>
                  <span className="preview-menu">DASHBOARD</span>
                </div>

                <div className="lendswift-content">
                  <span className="preview-eyebrow">SMART LOAN EXPERIENCE</span>
                  <h3>Finance,<br />Made Simpler.</h3>
                  <div className="loan-panel">
                    <span>Loan application</span>
                    <strong>Application overview</strong>
                    <div className="loan-progress">
                      <span />
                    </div>
                    <small>Application progress</small>
                  </div>
                </div>
                <span className="preview-number">02</span>
              </div>

              <div className="portfolio-info">
                <div className="portfolio-meta">
                  <span>WEB APPLICATION</span>
                  <span>2026</span>
                </div>
                <h3>LendSwift</h3>
                <p>
                  A streamlined loan application experience featuring a guided
                  multi-step form and structured data validation.
                </p>
                <div className="portfolio-tags">
                  <span>React</span>
                  <span>Vite</span>
                  <span>Zod</span>
                </div>
                <a className="portfolio-link" href="#contact">
                  Discuss a Similar Project <span>↗</span>
                </a>
              </div>
            </article>

            <article className="portfolio-card">
              <div className="portfolio-preview splitkar-preview">
                <div className="preview-topbar">
                  <span className="preview-brand">SPLITKAR</span>
                  <span className="preview-menu">MY GROUPS</span>
                </div>

                <div className="splitkar-content">
                  <span className="preview-eyebrow">SHARED EXPENSES, SIMPLIFIED</span>
                  <h3>Split Expenses.<br />Stay Connected.</h3>
                  <div className="expense-panel">
                    <div className="expense-row">
                      <span>Hostel Room 202</span>
                      <strong>₹2,450</strong>
                    </div>
                    <div className="expense-row">
                      <span>Goa Trip</span>
                      <strong>₹5,800</strong>
                    </div>
                    <div className="expense-row">
                      <span>Flat 3BHK</span>
                      <strong>₹1,200</strong>
                    </div>
                  </div>
                </div>
                <span className="preview-number">03</span>
              </div>

              <div className="portfolio-info">
                <div className="portfolio-meta">
                  <span>MOBILE APPLICATION</span>
                  <span>2026</span>
                </div>
                <h3>SplitKar</h3>
                <p>
                  An expense-sharing app concept for groups to record shared
                  spending, track balances, and manage settlements.
                </p>
                <div className="portfolio-tags">
                  <span>React Native</span>
                  <span>Expo</span>
                  <span>Firebase</span>
                </div>
                <a className="portfolio-link" href="#contact">
                  Discuss a Similar Project <span>↗</span>
                </a>
              </div>
            </article>
          </div>

          <div className="portfolio-bottom">
            <p>Have an idea you&apos;d like to bring to life?</p>
            <a href="#contact">Let&apos;s Talk About It <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="workflow-section">
        <div className="section-heading">
          <span className="section-tag">HOW WE WORK</span>
          <h2>
            From Vision to <span>Reality.</span>
          </h2>
          <p>
            A clear, collaborative process that transforms your ideas
            into powerful digital solutions.
          </p>
        </div>

        <div className="workflow-grid">
          <div className="workflow-card">
            <span className="workflow-number">01</span>
            <div className="workflow-icon">⌕</div>
            <h3>Discover</h3>
            <p>
              We understand your goals, challenges and vision
              before planning the right solution.
            </p>
            <span className="workflow-bottom">01 — DISCOVERY</span>
          </div>

          <div className="workflow-card">
            <span className="workflow-number">02</span>
            <div className="workflow-icon">◇</div>
            <h3>Strategize</h3>
            <p>
              We create a clear roadmap, design the experience
              and define the technology.
            </p>
            <span className="workflow-bottom">02 — PLANNING</span>
          </div>

          <div className="workflow-card">
            <span className="workflow-number">03</span>
            <div className="workflow-icon">⌘</div>
            <h3>Develop</h3>
            <p>
              We build, integrate and test your solution
              with attention to quality and performance.
            </p>
            <span className="workflow-bottom">03 — EXECUTION</span>
          </div>

          <div className="workflow-card">
            <span className="workflow-number">04</span>
            <div className="workflow-icon">↗</div>
            <h3>Launch & Grow</h3>
            <p>
              We launch your solution and help you improve
              as your business evolves.
            </p>
            <span className="workflow-bottom">04 — GROWTH</span>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-container">
          <div className="contact-glow" />

          <span className="section-tag">HAVE A PROJECT IN MIND?</span>

          <h2>
            Let&apos;s Build Something
            <br />
            <span>Extraordinary.</span>
          </h2>

          <p className="contact-description">
            Have an idea, a business challenge, or a project waiting to happen?
            Let&apos;s talk about how technology can move it forward.
          </p>

          <button
            type="button"
            className="contact-button"
            onClick={() => {
              setSubmitStatus("");
              setIsContactOpen(true);
            }}
          >
            Start a Conversation <span>↗</span>
          </button>

          <div className="contact-details">
            <div>
              <span className="contact-label">EMAIL US</span>
              <a href="mailto:nexaimer91@gmail.com">
                nexaimer91@gmail.com
              </a>
            </div>

            <div>
              <span className="contact-label">LET&apos;S CONNECT</span>
              <span className="contact-note">
                Ideas start with a conversation.
              </span>
            </div>
          </div>
        </div>

        {isContactOpen && (
          <div
            className="contact-modal-overlay"
            onClick={() => {
              if (!isSending) setIsContactOpen(false);
            }}
          >
            <div
              className="contact-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-modal-title"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="contact-modal-close"
                onClick={() => {
                  if (!isSending) setIsContactOpen(false);
                }}
                aria-label="Close contact form"
                disabled={isSending}
              >
                ×
              </button>

              <span className="section-tag">LET&apos;S TALK</span>

              <h2 id="contact-modal-title">Start a Conversation</h2>

              <p>
                Tell us about your project. We&apos;ll be happy to hear from you.
              </p>

              <form onSubmit={handleContactSubmit}>
                <div className="contact-form-grid">
                  <div className="contact-form-field">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div className="contact-form-field">
                    <label htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>

                  <div className="contact-form-field">
                    <label htmlFor="contact-company">Company Name</label>
                    <input
                      id="contact-company"
                      type="text"
                      name="company"
                      placeholder="Your company (optional)"
                    />
                  </div>

                  <div className="contact-form-field">
                    <label htmlFor="contact-service">Service Interested In *</label>
                    <select
                      id="contact-service"
                      name="service"
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>Select a service</option>
                      <option>Web Development</option>
                      <option>App Development</option>
                      <option>Digital Solutions</option>
                      <option>ServiceNow Solutions</option>
                      <option>Business Automation</option>
                      <option>Finance & Business Support</option>
                      <option>IT Consulting</option>
                      <option>Software Development</option>
                      <option>Video Editing</option>
                      <option>Graphic Design</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="contact-form-field full-width">
                    <label htmlFor="contact-budget">Project Budget</label>
                    <select
                      id="contact-budget"
                      name="budget"
                      defaultValue=""
                    >
                      <option value="">Select your budget (optional)</option>
                      <option>Below ₹10,000</option>
                      <option>₹10,000 – ₹25,000</option>
                      <option>₹25,000 – ₹50,000</option>
                      <option>₹50,000 – ₹1,00,000</option>
                      <option>Above ₹1,00,000</option>
                      <option>Not decided yet</option>
                    </select>
                  </div>

                  <div className="contact-form-field full-width">
                    <label htmlFor="contact-message">Project Details *</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder="Tell us about your idea or project..."
                      required
                    />
                  </div>
                </div>

                {submitStatus === "success" && (
                  <p className="contact-form-success" role="status">
                    Thank you! Your enquiry has been sent successfully.
                    We&apos;ll get back to you soon.
                  </p>
                )}

                {submitStatus === "error" && (
                  <p className="contact-form-error" role="alert">
                    Something went wrong. Please try again or email us directly.
                  </p>
                )}

                <button
                  type="submit"
                  className="contact-submit-button"
                  disabled={isSending}
                >
                  {isSending ? "Sending..." : "Submit Inquiry"}
                  {!isSending && <span> ↗</span>}
                </button>
              </form>
            </div>
          </div>
        )}
      </section>

      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-main">
            <div className="footer-brand">
              <a href="#hero" className="footer-logo">
                <img src="/Nexa.png" alt="" className="logo-symbol" />
                <img src="/nexaimer%20logo.png" alt="Nexaimer" className="logo-wordmark" />
              </a>

              <p>
                Turning ideas into meaningful digital experiences through
                technology, creativity and innovation.
              </p>

              <a
                href="mailto:nexaimer91@gmail.com"
                className="footer-email"
              >
                nexaimer91@gmail.com ↗
              </a>
            </div>

            <div className="footer-column">
              <h4>EXPLORE</h4>
              <a href="#hero">Home</a>
              <a href="#about">About Us</a>
              <a href="#services">Services</a>
              <a href="#portfolio">Our Work</a>
              <a href="#contact">Contact</a>
            </div>

            <div className="footer-column">
              <h4>OUR SERVICES</h4>
              <a href="#services">Web Development</a>
              <a href="#services">App Development</a>
              <a href="#services">ServiceNow Solutions</a>
              <a href="#services">Business Automation</a>
              <a href="#services">IT Consulting</a>
            </div>

            <div className="footer-column">
              <h4>OUR PRODUCTS</h4>
              <a
                href="https://tools.nexaimer.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Nexaimer PDF Tools ↗
              </a>
              <a href="#portfolio">LendSwift</a>
              <a href="#portfolio">SplitKar</a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 Nexaimer. All rights reserved.</p>

            <div className="footer-legal">
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms & Conditions</a>
              <a href="/disclaimer">Disclaimer</a>
            </div>

            <a href="#hero" className="back-to-top">
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
