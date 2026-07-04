import { useState, useEffect, useRef } from "react";

const NAV = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

const SKILLS = {
  Backend: ["Django", "Django REST Framework", "Python", "PHP"],
  Frontend: ["ReactJS", "HTML5", "CSS3", "JavaScript"],
  Database: ["MySQL", "SQLite", "SQL"],
  Tools: ["Git", "REST APIs", "Postman"],
};

const PROJECTS = [
  {
    name: "RecycHBS",
    subtitle: "Waste Recycling Platform",
    desc: "A Rapido-style platform connecting customers with waste dealers for real-time recycling pickup scheduling.",
    tech: ["Django REST Framework", "ReactJS", "SQL"],
    icon: "♻️",
    accent: "#3b82f6",
  },
  {
    name: "Shiralure",
    subtitle: "E-Commerce Saree Platform",
    desc: "Full-featured e-commerce site with product listing, cart, checkout, order management, and inventory modules.",
    tech: ["Django REST APIs", "ReactJS", "MySQL"],
    icon: "🛍️",
    accent: "#06b6d4",
  },
    {
    name: "JeyaMotors",
    subtitle: "Bike showroom Management",
    desc: "JeyaMotors is a responsive web application for a modern bike showroom.",
    tech: ["PhP", "Html", "Css", "MySQL"],
    icon: "🏍️",
    accent: "#06b6d4",
  },
];

function ResumeModal({ onClose }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 999,
      background: "rgba(2,8,20,0.95)", backdropFilter: "blur(10px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: "24px",
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: "#0d1526", border: "1px solid #1e3a5f",
        borderRadius: 20, width: "100%", maxWidth: 740,
        maxHeight: "90vh", overflowY: "auto",
        padding: "44px 48px", position: "relative",
        fontFamily: "'Outfit', sans-serif",
      }}>
        <button onClick={onClose} style={{
          position: "absolute", top: 20, right: 20,
          background: "#111e35", border: "1px solid #1e3a5f",
          color: "#64748b", borderRadius: 8, width: 36, height: 36,
          cursor: "pointer", fontSize: 18, display: "flex",
          alignItems: "center", justifyContent: "center",
        }}>×</button>

        <div style={{ borderBottom: "1px solid #1e3a5f", paddingBottom: 28, marginBottom: 28 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#3b82f6", letterSpacing: "0.2em", marginBottom: 10 }}>RÉSUMÉ</div>
          <h1 style={{ fontSize: 42, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 4, color: "#f0f6ff" }}>
            San<span style={{ color: "#3b82f6" }}>thosh</span>
          </h1>
          <p style={{ color: "#60a5fa", fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Web Developer · 1 Year Experience</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, fontSize: 14, color: "#64748b" }}>
            {[["✉", "santhoshwep2005@gmail.com"], ["📞", "+91 88389 83063"], ["📍", "Chennai, Tamil Nadu"]].map(([ic, txt]) => (
              <span key={txt} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ color: "#3b82f6" }}>{ic}</span> {txt}
              </span>
            ))}
          </div>
        </div>

        {[
          { label: "PROFESSIONAL SUMMARY", content: (
            <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.8 }}>
              Web Developer with 1 year of professional experience at Hudsmer Business Solutions, specialising in Django REST Framework, ReactJS, and SQL. Proven track record delivering real-world applications including a recycling platform (RecycHub) and an e-commerce saree store (Shiralure). BCA graduate with a passion for full-stack web development.
            </p>
          )},
          { label: "WORK EXPERIENCE", content: (
            <div style={{ background: "#0a1628", border: "1px solid #1e3a5f", borderRadius: 12, padding: "20px 22px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 4, marginBottom: 4 }}>
                <span style={{ fontWeight: 700, fontSize: 16, color: "#f0f6ff" }}>Web Developer</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#3b82f6" }}>2024 – 2025</span>
              </div>
              <p style={{ color: "#60a5fa", fontSize: 13, marginBottom: 14 }}>Hudsmer Business Solutions, Chennai</p>
              {["Built and maintained RESTful APIs using Django REST Framework for production web applications.",
                "Developed ReactJS frontend components integrated with backend APIs via Axios.",
                "Managed SQL databases (MySQL/SQLite) — schema design, queries, and optimisation.",
                "Participated in code reviews, debugging sessions, and agile sprint planning."].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                  <span style={{ color: "#3b82f6", fontFamily: "'JetBrains Mono', monospace", fontSize: 12, flexShrink: 0, marginTop: 2 }}>▸</span>
                  <span style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.7 }}>{item}</span>
                </div>
              ))}
            </div>
          )},
          { label: "PROJECTS", content: (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[{ name: "RecycHub", sub: "Waste Recycling Platform", points: ["Django REST Framework backend with SQL schema; ReactJS dealer & customer dashboards.", "Enabled real-time recycling pickup scheduling between customers and waste dealers."] },
                { name: "Shiralure", sub: "E-Commerce Saree Platform", points: ["Full e-commerce site: product listing, cart, checkout, and order management.", "Django REST APIs + ReactJS frontend with product search, filter, and inventory modules."] }
              ].map((p) => (
                <div key={p.name} style={{ background: "#0a1628", border: "1px solid #1e3a5f", borderRadius: 12, padding: "16px 20px" }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2, color: "#f0f6ff" }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: "#60a5fa", marginBottom: 10 }}>{p.sub}</div>
                  {p.points.map((pt, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, marginBottom: 6 }}>
                      <span style={{ color: "#3b82f6", fontSize: 11, flexShrink: 0, marginTop: 3 }}>▸</span>
                      <span style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.7 }}>{pt}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )},
          { label: "TECHNICAL SKILLS", content: (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[["Backend", "Django, Django REST Framework, Python, PHP"],
                ["Frontend", "ReactJS, HTML5, CSS3"],
                ["Database", "SQL — MySQL, SQLite"],
                ["Tools", "Git, REST APIs, Postman, JavaScript"]].map(([cat, val]) => (
                <div key={cat} style={{ display: "flex", gap: 12, fontSize: 13, background: "#0a1628", border: "1px solid #1e3a5f", borderRadius: 8, padding: "10px 16px" }}>
                  <span style={{ color: "#3b82f6", fontFamily: "'JetBrains Mono', monospace", minWidth: 100, flexShrink: 0 }}>{cat}</span>
                  <span style={{ color: "#94a3b8" }}>{val}</span>
                </div>
              ))}
            </div>
          )},
          { label: "EDUCATION", content: (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[["Bachelor of Computer Application (BCA)", "Sri Sankara Bagavathi Arts and Science College", "2022 – 2025"],
                ["HSC — Computer Science", "Anitha Kumaran Matric Hr. Sec. School", "Completed 2022"]].map(([deg, school, yr]) => (
                <div key={deg} style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 4, background: "#0a1628", border: "1px solid #1e3a5f", borderRadius: 8, padding: "12px 16px" }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: "#f0f6ff" }}>{deg}</div>
                    <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{school}</div>
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#3b82f6", alignSelf: "center" }}>{yr}</span>
                </div>
              ))}
            </div>
          )},
        ].map(({ label, content }) => (
          <div key={label} style={{ marginBottom: 28 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#3b82f6", letterSpacing: "0.15em", marginBottom: 14 }}>// {label}</div>
            {content}
          </div>
        ))}

        <div style={{ borderTop: "1px solid #1e3a5f", paddingTop: 20 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#3b82f6", letterSpacing: "0.15em", marginBottom: 12 }}>// SOFT SKILLS</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {["Communication", "Team Collaboration", "Quick Learner", "Problem Solving", "Hindi & English"].map((s) => (
              <span key={s} style={{ background: "#0a1e38", border: "1px solid #1e3a5f", color: "#60a5fa", padding: "5px 12px", borderRadius: 6, fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionObserver({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.classList.add("visible");
    }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className="section-fade">{children}</div>;
}

export default function Portfolio() {
  const [active, setActive] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [showResume, setShowResume] = useState(false);
  const sectionRefs = useRef([]);
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handler = () => {
      setScrollY(el.scrollTop);
      const offsets = sectionRefs.current.map((r) => r?.offsetTop ?? 0);
      const idx = offsets.reduce((best, top, i) => el.scrollTop + 80 >= top ? i : best, 0);
      setActive(idx);
    };
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (i) => sectionRefs.current[i]?.scrollIntoView({ behavior: "smooth" });
  const heroOpacity = Math.max(0, 1 - scrollY / 500);
  const heroSlide = Math.min(scrollY * 0.25, 80);

  return (
    <div style={{ fontFamily: "'Outfit', 'JetBrains Mono', sans-serif", background: "#020c1b", color: "#ccd6f6", minHeight: "100vh", width: "100%" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { width: 100%; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #020c1b; }
        ::-webkit-scrollbar-thumb { background: #3b82f6; border-radius: 2px; }
        .section-fade { opacity: 0; transform: translateY(36px); transition: opacity 0.8s ease, transform 0.8s ease; }
        .section-fade.visible { opacity: 1; transform: translateY(0); }
        .skill-pill { display: inline-block; background: #0a1628; border: 1px solid #1e3a5f; color: #93c5fd; padding: 7px 16px; border-radius: 6px; font-size: 13px; font-family: 'JetBrains Mono', monospace; margin: 4px; transition: all 0.2s; cursor: default; }
        .skill-pill:hover { border-color: #3b82f6; color: #60a5fa; background: #0d1f3c; }
        .project-card { background: #0a1628; border: 1px solid #1e3a5f; border-radius: 16px; padding: 32px; transition: all 0.3s; }
        .project-card:hover { border-color: #3b82f688; transform: translateY(-6px); box-shadow: 0 20px 60px #3b82f610; }
        .nav-link { background: none; border: none; color: #64748b; font-family: 'Outfit', sans-serif; font-size: 13px; font-weight: 600; cursor: pointer; padding: 8px 14px; border-radius: 6px; transition: all 0.2s; letter-spacing: 0.06em; text-transform: uppercase; }
        .nav-link:hover { color: #ccd6f6; }
        .nav-link.active { color: #3b82f6; }
        .cta-btn { background: #3b82f6; color: #fff; border: none; padding: 14px 32px; border-radius: 8px; font-family: 'Outfit', sans-serif; font-size: 15px; font-weight: 700; cursor: pointer; transition: all 0.2s; letter-spacing: 0.02em; display: inline-flex; align-items: center; gap: 8px; }
        .cta-btn:hover { background: #2563eb; transform: translateY(-2px); box-shadow: 0 8px 24px #3b82f640; }
        .outline-btn { background: transparent; color: #3b82f6; border: 1.5px solid #3b82f6; padding: 13px 30px; border-radius: 8px; font-family: 'Outfit', sans-serif; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.2s; display: inline-flex; align-items: center; gap: 8px; }
        .outline-btn:hover { background: #3b82f615; transform: translateY(-2px); }
        .ghost-btn { background: transparent; color: #64748b; border: 1.5px solid #1e3a5f; padding: 13px 30px; border-radius: 8px; font-family: 'Outfit', sans-serif; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.2s; display: inline-flex; align-items: center; gap: 8px; }
        .ghost-btn:hover { border-color: #3b82f660; color: #93c5fd; transform: translateY(-2px); }
        .tech-tag { background: #0a1e38; border: 1px solid #1e3a5f; color: #60a5fa; padding: 4px 10px; border-radius: 5px; font-size: 12px; font-family: 'JetBrains Mono', monospace; margin: 3px 3px 0 0; display: inline-block; }
        .contact-link { display: flex; align-items: center; gap: 14px; color: #94a3b8; text-decoration: none; padding: 18px 22px; border: 1px solid #1e3a5f; border-radius: 12px; transition: all 0.25s; font-size: 15px; background: #07111f; }
        .contact-link:hover { border-color: #3b82f666; color: #60a5fa; background: #0a1e38; }
        .dot-grid { position: fixed; inset: 0; pointer-events: none; z-index: 0; background-image: radial-gradient(circle, #1e3a5f22 1px, transparent 1px); background-size: 40px 40px; }
        .scrollable { height: 100vh; overflow-y: auto; scroll-behavior: smooth; position: relative; z-index: 1; }
        /* FULL WIDTH SECTIONS */
        .full-section { min-height: 100vh; width: 100%; display: flex; flex-direction: column; justify-content: center; padding: 100px 0 80px; }
        .inner { width: 100%; max-width: 1280px; margin: 0 auto; padding: 0 64px; }
        @media (max-width: 900px) { .inner { padding: 0 28px; } }
        @media (max-width: 600px) { .inner { padding: 0 18px; } .full-section { padding: 80px 0 60px; } .hero-btns { flex-direction: column; } }
        .section-label { font-size: 12px; font-family: 'JetBrains Mono', monospace; color: #3b82f6; letter-spacing: 0.22em; text-transform: uppercase; margin-bottom: 14px; }
        .section-title { font-size: clamp(34px, 5vw, 56px); font-weight: 800; line-height: 1.1; margin-bottom: 20px; color: #f0f6ff; }
        .divider { width: 52px; height: 3px; background: linear-gradient(90deg, #3b82f6, #06b6d4); margin-bottom: 40px; border-radius: 2px; }
        /* HORIZONTAL LINE ACCENT for hero */
        .stat-num { font-size: 30px; font-weight: 800; color: #3b82f6; }
        .stat-lbl { font-size: 13px; color: #475569; margin-top: 4px; }
        /* Stripe accent band on top of page */
        .top-stripe { position: fixed; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, #3b82f6, #06b6d4, #8b5cf6); z-index: 200; }
      `}</style>

      <div className="dot-grid" />
      {/* Ambient glow blobs */}
      <div style={{ position: "fixed", width: 700, height: 700, borderRadius: "50%", background: "#3b82f6", opacity: 0.03, top: -200, right: -200, filter: "blur(80px)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", width: 600, height: 600, borderRadius: "50%", background: "#06b6d4", opacity: 0.03, bottom: 0, left: -200, filter: "blur(80px)", pointerEvents: "none", zIndex: 0 }} />

      <div className="top-stripe" />
      {showResume && <ResumeModal onClose={() => setShowResume(false)} />}

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 2, left: 0, right: 0, zIndex: 100,
        background: scrollY > 60 ? "#020c1bdd" : "transparent",
        backdropFilter: scrollY > 60 ? "blur(14px)" : "none",
        borderBottom: scrollY > 60 ? "1px solid #0f2040" : "none",
        transition: "all 0.3s", padding: "0 64px",
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 66 }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, fontWeight: 500, color: "#3b82f6", letterSpacing: "0.05em" }}>S.dev</span>
          <div style={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center" }}>
            {NAV.map((n, i) => (
              <button key={n} className={`nav-link${active === i ? " active" : ""}`} onClick={() => scrollTo(i)}>{n}</button>
            ))}
            <button onClick={() => setShowResume(true)} style={{
              marginLeft: 10, background: "#3b82f620", border: "1px solid #3b82f660", color: "#60a5fa",
              fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 700, cursor: "pointer",
              padding: "8px 18px", borderRadius: 7, letterSpacing: "0.05em", transition: "all 0.2s",
            }}>Resume</button>
          </div>
        </div>
      </nav>

      <div className="scrollable" ref={containerRef}>

        {/* ── HERO ── */}
        <section ref={(el) => (sectionRefs.current[0] = el)} className="full-section">
          <div className="inner">
            <div style={{ opacity: heroOpacity, transform: `translateY(${heroSlide}px)`, transition: "none" }}>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "#3b82f6", letterSpacing: "0.22em", marginBottom: 28 }}>
                &gt; hello — I'm
              </p>
              <h1 style={{ fontSize: "clamp(56px, 10vw, 112px)", fontWeight: 800, lineHeight: 1.0, letterSpacing: "-0.025em", marginBottom: 12, color: "#f0f6ff" }}>
                San<span style={{ color: "#3b82f6" }}>thosh</span>
              </h1>
              <h2 style={{ fontSize: "clamp(20px, 3.5vw, 36px)", fontWeight: 500, color: "#334155", marginBottom: 36, letterSpacing: "-0.01em" }}>
                Full-Stack Web Developer
              </h2>
              <p style={{ fontSize: 18, color: "#64748b", lineHeight: 1.9, maxWidth: 600, marginBottom: 52 }}>
                Building production-grade web apps with <span style={{ color: "#93c5fd" }}>Django REST Framework</span> &amp; <span style={{ color: "#93c5fd" }}>ReactJS</span>. 1 year crafting real-world solutions at Hudsmer Business Solutions, Chennai.
              </p>
              <div className="hero-btns" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <button className="cta-btn" onClick={() => scrollTo(3)}>View My Work <span style={{ fontSize: 18 }}>→</span></button>
                <button className="outline-btn" onClick={() => scrollTo(5)}>Get In Touch <span style={{ fontSize: 16 }}>✉</span></button>
                <button className="ghost-btn" onClick={() => setShowResume(true)}>View Resume <span style={{ fontSize: 15 }}>📄</span></button>
              </div>
              <div style={{ display: "flex", gap: 48, marginTop: 72, paddingTop: 36, borderTop: "1px solid #0f2040", flexWrap: "wrap" }}>
                {[["1+", "Year Experience"], ["2", "Projects Shipped"], ["5+", "Technologies"], ["∞", "Lines of Code"]].map(([n, l]) => (
                  <div key={l}>
                    <div className="stat-num">{n}</div>
                    <div className="stat-lbl">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <SectionObserver>
          <section ref={(el) => (sectionRefs.current[1] = el)} className="full-section" style={{ background: "#030e1e" }}>
            <div className="inner">
              <p className="section-label">01 / About</p>
              <h2 className="section-title">Who I Am</h2>
              <div className="divider" />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 56 }}>
                <div>
                  <p style={{ color: "#64748b", fontSize: 17, lineHeight: 1.9, marginBottom: 22 }}>
                    I'm a BCA graduate and web developer with a passion for building clean, efficient full-stack applications. Based in <span style={{ color: "#60a5fa" }}>Chennai, Tamil Nadu</span>, I've spent the last year honing my skills at Hudsmer Business Solutions.
                  </p>
                  <p style={{ color: "#64748b", fontSize: 17, lineHeight: 1.9 }}>
                    I specialise in Django REST Framework for robust backends and ReactJS for interactive frontends — bridging the gap between data and delightful user experiences.
                  </p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {[["🎓", "BCA Graduate", "Sri Sankara Bagavathi Arts & Science College, 2025"],
                    ["💼", "Web Developer", "Hudsmer Business Solutions, 2024–2025"],
                    ["📍", "Location", "Chennai, Tamil Nadu, India"],
                    ["🌐", "Languages", "Hindi & English"],
                  ].map(([icon, title, val]) => (
                    <div key={title} style={{ display: "flex", gap: 16, alignItems: "flex-start", padding: "16px 20px", background: "#07111f", border: "1px solid #0f2040", borderRadius: 12 }}>
                      <span style={{ fontSize: 22 }}>{icon}</span>
                      <div>
                        <div style={{ fontSize: 13, color: "#3b82f6", fontWeight: 600, marginBottom: 3, fontFamily: "'JetBrains Mono', monospace" }}>{title}</div>
                        <div style={{ fontSize: 14, color: "#475569" }}>{val}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </SectionObserver>

        {/* ── SKILLS ── */}
        <SectionObserver>
          <section ref={(el) => (sectionRefs.current[2] = el)} className="full-section">
            <div className="inner">
              <p className="section-label">02 / Skills</p>
              <h2 className="section-title">Technical Stack</h2>
              <div className="divider" />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
                {Object.entries(SKILLS).map(([cat, items]) => (
                  <div key={cat} style={{ background: "#07111f", border: "1px solid #0f2040", borderRadius: 16, padding: 28 }}>
                    <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: "#3b82f6", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 18 }}>{cat}</div>
                    <div style={{ display: "flex", flexWrap: "wrap" }}>
                      {items.map((s) => <span key={s} className="skill-pill">{s}</span>)}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 32, padding: "28px 28px", background: "#07111f", border: "1px solid #0f2040", borderRadius: 16 }}>
                <div style={{ fontSize: 12, color: "#3b82f6", fontFamily: "'JetBrains Mono', monospace", marginBottom: 18, letterSpacing: "0.15em" }}>// soft_skills.json</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {["Communication", "Team Collaboration", "Quick Learner", "Problem Solving", "Agile Sprints", "Code Review"].map((s) => (
                    <span key={s} style={{ background: "#0a1e38", border: "1px solid #1e3a5f", color: "#64748b", padding: "8px 18px", borderRadius: 8, fontSize: 14 }}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </SectionObserver>

        {/* ── PROJECTS ── */}
        <SectionObserver>
          <section ref={(el) => (sectionRefs.current[3] = el)} className="full-section" style={{ background: "#030e1e" }}>
            <div className="inner">
              <p className="section-label">03 / Projects</p>
              <h2 className="section-title">What I've Built</h2>
              <div className="divider" />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 28 }}>
                {PROJECTS.map((p) => (
                  <div key={p.name} className="project-card">
                    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
                      <div style={{ width: 52, height: 52, borderRadius: 14, background: `${p.accent}18`, border: `1px solid ${p.accent}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{p.icon}</div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 22, color: "#f0f6ff" }}>{p.name}</div>
                        <div style={{ fontSize: 13, color: p.accent, fontFamily: "'JetBrains Mono', monospace" }}>{p.subtitle}</div>
                      </div>
                    </div>
                    <p style={{ color: "#475569", fontSize: 15, lineHeight: 1.8, marginBottom: 22 }}>{p.desc}</p>
                    <div>{p.tech.map((t) => <span key={t} className="tech-tag">{t}</span>)}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </SectionObserver>

        {/* ── EXPERIENCE ── */}
        <SectionObserver>
          <section ref={(el) => (sectionRefs.current[4] = el)} className="full-section">
            <div className="inner">
              <p className="section-label">04 / Experience</p>
              <h2 className="section-title">Work History</h2>
              <div className="divider" />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 48 }}>
                <div style={{ position: "relative", paddingLeft: 32, borderLeft: "2px solid #1e3a5f" }}>
                  <div style={{ position: "absolute", left: -7, top: 4, width: 12, height: 12, borderRadius: "50%", background: "#3b82f6", boxShadow: "0 0 0 4px #3b82f630" }} />
                  <div style={{ marginBottom: 8 }}>
                    <span style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace", color: "#3b82f6", letterSpacing: "0.12em" }}>2024 – 2025</span>
                  </div>
                  <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 6, color: "#f0f6ff" }}>Web Developer</h3>
                  <p style={{ color: "#60a5fa", fontSize: 15, marginBottom: 22 }}>Hudsmer Business Solutions · Chennai</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {["Built and maintained RESTful APIs using Django REST Framework for production web applications.",
                      "Developed ReactJS frontend components integrated with backend APIs via Axios.",
                      "Managed SQL databases (MySQL/SQLite) — schema design, queries, and optimisation.",
                      "Participated in code reviews, debugging sessions, and agile sprint planning."].map((item, i) => (
                      <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start", background: "#07111f", border: "1px solid #0f2040", borderRadius: 10, padding: "14px 18px" }}>
                        <span style={{ color: "#3b82f6", fontFamily: "'JetBrains Mono', monospace", fontSize: 14, flexShrink: 0, marginTop: 1 }}>▸</span>
                        <span style={{ color: "#64748b", fontSize: 15, lineHeight: 1.7 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 22, color: "#334155" }}>Education</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {[{ title: "Bachelor of Computer Application", school: "Sri Sankara Bagavathi Arts and Science College", year: "2022 – 2025" },
                      { title: "HSC — Computer Science", school: "Anitha Kumaran Matric Hr. Sec. School", year: "Completed 2022" }].map((e) => (
                      <div key={e.title} style={{ background: "#07111f", border: "1px solid #0f2040", borderRadius: 14, padding: "22px 24px" }}>
                        <div style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace", color: "#3b82f6", marginBottom: 10 }}>{e.year}</div>
                        <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 6, color: "#f0f6ff" }}>{e.title}</div>
                        <div style={{ fontSize: 13, color: "#475569" }}>{e.school}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </SectionObserver>

        {/* ── CONTACT ── */}
        <SectionObserver>
          <section ref={(el) => (sectionRefs.current[5] = el)} className="full-section" style={{ background: "#030e1e" }}>
            <div className="inner">
              <p className="section-label">05 / Contact</p>
              <h2 className="section-title">Let's Work Together</h2>
              <div className="divider" />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 64 }}>
                <div>
                  <p style={{ color: "#64748b", fontSize: 18, lineHeight: 1.9, marginBottom: 16, maxWidth: 460 }}>
                    Open to new opportunities, collaborations, or just a good tech chat. Reach out — I'll get back to you.
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 36 }}>
                    <a href="mailto:santhoshwep2005@gmail.com" className="contact-link">
                      <span style={{ fontSize: 22 }}>✉️</span>
                      <div>
                        <div style={{ fontSize: 12, color: "#334155", marginBottom: 2, fontFamily: "'JetBrains Mono', monospace" }}>EMAIL</div>
                        <div>santhoshwep2005@gmail.com</div>
                      </div>
                    </a>
                    <a href="tel:+918838983063" className="contact-link">
                      <span style={{ fontSize: 22 }}>📞</span>
                      <div>
                        <div style={{ fontSize: 12, color: "#334155", marginBottom: 2, fontFamily: "'JetBrains Mono', monospace" }}>PHONE</div>
                        <div>+91 88389 83063</div>
                      </div>
                    </a>
                    <div className="contact-link" style={{ cursor: "default" }}>
                      <span style={{ fontSize: 22 }}>📍</span>
                      <div>
                        <div style={{ fontSize: 12, color: "#334155", marginBottom: 2, fontFamily: "'JetBrains Mono', monospace" }}>LOCATION</div>
                        <div>Chennai, Tamil Nadu, India</div>
                      </div>
                    </div>
                  </div>
                  <button className="ghost-btn" onClick={() => setShowResume(true)} style={{ marginTop: 16, width: "100%", justifyContent: "center" }}>
                    View Full Resume 📄
                  </button>
                </div>
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ background: "#07111f", border: "1px solid #0f2040", borderRadius: 20, padding: "40px 36px", textAlign: "center" }}>
                    <div style={{ fontSize: 48, marginBottom: 20 }}>👨‍💻</div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "#3b82f6", marginBottom: 12, letterSpacing: "0.15em" }}>STATUS</div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 20 }}>
                      <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e", display: "inline-block", boxShadow: "0 0 0 3px #22c55e30" }} />
                      <span style={{ color: "#22c55e", fontWeight: 600, fontSize: 15 }}>Available for Work</span>
                    </div>
                    <p style={{ color: "#475569", fontSize: 14, lineHeight: 1.8 }}>Looking for full-stack web developer roles in Chennai or remote. Django + React specialist.</p>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 72, paddingTop: 32, borderTop: "1px solid #0f2040", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", color: "#3b82f6", fontSize: 15 }}>Santhosh · Web Developer</span>
                <span style={{ fontSize: 13, color: "#1e3a5f" }}>© 2025 · Built with React</span>
              </div>
            </div>
          </section>
        </SectionObserver>

      </div>

      {/* Dot nav */}
      <div style={{ position: "fixed", right: 24, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 10, zIndex: 200 }}>
        {NAV.map((n, i) => (
          <button key={i} onClick={() => scrollTo(i)} title={n} style={{
            width: active === i ? 8 : 5, height: active === i ? 8 : 5,
            borderRadius: "50%", background: active === i ? "#3b82f6" : "#1e3a5f",
            border: "none", cursor: "pointer", transition: "all 0.25s", padding: 0,
          }} />
        ))}
      </div>
    </div>
  );
}