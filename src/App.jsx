import ProjectsSection from "./components/ProjectsSection";
import { useState, useEffect, useRef, useCallback, memo } from "react";
import {
  profile,
  aboutContent,
  tmOnePhotos,
  activities,
  certificates,
  skillGroups,
} from "./data/projects";
import "./App.css";

// Automatically grabs all images inside src/assets/about/
const aboutSlides = Object.values(
  import.meta.glob("./assets/about/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}", {
    eager: true,
    import: "default",
  })
);

const getVisibleCards = () => {
  if (typeof window === "undefined") return 4;
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 4;
};

function DigitalIdCard({ portrait, name, shortName }) {
  const tiltRef = useRef(null);
  const timerRef = useRef(null);
  const [spinCount, setSpinCount] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = tiltRef.current;
    if (!el || isSpinning) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 14;
    const ry = (x - 0.5) * 16;

    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--sheen", "1");
  };

  const handlePointerLeave = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--sheen", "0");
  };

  const handleSpin = () => {
    if (isSpinning) return;
    handlePointerLeave();
    setIsSpinning(true);
    setSpinCount((prev) => prev + 1);
    timerRef.current = setTimeout(() => {
      setIsSpinning(false);
    }, 1250);
  };

  return (
    <div className="digital-id-stage">
      <div className={`digital-id-float ${isSpinning ? "is-spinning" : ""}`}>
        <div
          ref={tiltRef}
          className="digital-id-tilt"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <button
            type="button"
            className={`digital-id-spinner ${isSpinning ? "is-spinning" : ""}`}
            style={{ transform: `rotateY(${spinCount * 720}deg)` }}
            onClick={handleSpin}
            aria-label={`Spin ${shortName} digital card`}
          >
            {/* Front Face — Portrait, Digital Scan & Hover Sheen */}
            <div className="digital-id-face digital-id-front">
              <div className="digital-id-photo-wrap">
                <img
                  src={portrait}
                  alt={name}
                  className="digital-id-photo"
                  draggable={false}
                />
                <div className="digital-id-scanline" aria-hidden="true" />
                <div className="digital-id-vignette" aria-hidden="true" />
                <span className="reticle reticle-tl" aria-hidden="true" />
                <span className="reticle reticle-tr" aria-hidden="true" />
                <span className="reticle reticle-bl" aria-hidden="true" />
                <span className="reticle reticle-br" aria-hidden="true" />
              </div>

              <div className="digital-id-caption">
                <span className="digital-id-name">{shortName}</span>
                <span className="digital-id-sub">CS Graduate • IIUM</span>
              </div>

              <div className="digital-id-glare" aria-hidden="true" />
            </div>

            {/* Back Face — Minimal Metallic Mark */}
            <div className="digital-id-face digital-id-back" aria-hidden="true">
              <div className="digital-id-back-grid" />
              <span className="digital-id-back-mark">afnnhrz.dev</span>
              <div className="digital-id-back-line" />
            </div>
          </button>
        </div>
      </div>

      <div
        className={`digital-id-shadow ${isSpinning ? "is-spinning" : ""}`}
        aria-hidden="true"
      />
    </div>
  );
}

const TmOneSlider = memo(function TmOneSlider({ photos }) {
  const shellRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const rafRef = useRef(null);

  const [maxIndex, setMaxIndex] = useState(() =>
    Math.max(0, photos.length - getVisibleCards())
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const maxIndexRef = useRef(maxIndex);
  const activeIndexRef = useRef(0);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    startIndex: 0,
    didDrag: false,
  });

  useEffect(() => {
    maxIndexRef.current = maxIndex;
  }, [maxIndex]);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const syncScrollUI = useCallback(() => {
    const shell = shellRef.current;
    const el = viewportRef.current;
    if (!shell || !el) return;

    const maxScrollLeft = Math.max(0, el.scrollWidth - el.clientWidth);
    const currentMax = maxIndexRef.current;

    // Update fade overlays via DOM classes so scrolling never triggers re-renders
    shell.classList.toggle("fade-left", el.scrollLeft > 4);
    shell.classList.toggle("fade-right", el.scrollLeft < maxScrollLeft - 4);

    let nextIdx = 0;
    if (maxScrollLeft > 0 && currentMax > 0) {
      if (el.scrollLeft <= 2) {
        nextIdx = 0;
      } else if (el.scrollLeft >= maxScrollLeft - 2) {
        nextIdx = currentMax;
      } else {
        nextIdx = Math.min(
          currentMax,
          Math.max(0, Math.round((el.scrollLeft / maxScrollLeft) * currentMax))
        );
      }
    }

    if (nextIdx !== activeIndexRef.current) {
      activeIndexRef.current = nextIdx;
      setActiveIndex(nextIdx);
    }
  }, []);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        syncScrollUI();
      });
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [syncScrollUI]);

  useEffect(() => {
    const updateLayout = () => {
      const nextMax = Math.max(0, photos.length - getVisibleCards());
      maxIndexRef.current = nextMax;
      setMaxIndex((prev) => (prev === nextMax ? prev : nextMax));
      syncScrollUI();
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);

    let observer;
    if (typeof ResizeObserver !== "undefined" && viewportRef.current) {
      observer = new ResizeObserver(updateLayout);
      observer.observe(viewportRef.current);
    }

    return () => {
      window.removeEventListener("resize", updateLayout);
      if (observer) observer.disconnect();
    };
  }, [photos.length, syncScrollUI]);

  const scrollToIndex = useCallback((index) => {
    const el = viewportRef.current;
    const track = trackRef.current;
    if (!el || !track) return;

    const currentMax = maxIndexRef.current;
    const clamped = Math.max(0, Math.min(currentMax, index));
    const maxScrollLeft = Math.max(0, el.scrollWidth - el.clientWidth);
    const targetCard = track.children[clamped];
    const targetLeft =
      clamped >= currentMax
        ? maxScrollLeft
        : targetCard
        ? Math.min(targetCard.offsetLeft, maxScrollLeft)
        : 0;

    activeIndexRef.current = clamped;
    setActiveIndex(clamped);
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
  }, []);

  const clearNudge = useCallback(() => {
    shellRef.current?.classList.remove("nudge-left", "nudge-right");
  }, []);

  const applyNudge = useCallback((clientX, rect) => {
    const shell = shellRef.current;
    if (!shell || dragRef.current.active || !rect) return;

    const isRight = clientX >= rect.left + rect.width / 2;
    shell.classList.toggle(
      "nudge-right",
      isRight && shell.classList.contains("fade-right")
    );
    shell.classList.toggle(
      "nudge-left",
      !isRight && shell.classList.contains("fade-left")
    );
  }, []);

  const finishMouseDrag = useCallback(
    (clientX, rect) => {
      const drag = dragRef.current;
      if (!drag.active) return;

      const delta = clientX - drag.startX;
      drag.active = false;
      shellRef.current?.classList.remove("dragging");

      if (drag.didDrag) {
        if (delta < -50) {
          scrollToIndex(Math.max(activeIndexRef.current, drag.startIndex + 1));
        } else if (delta > 50) {
          scrollToIndex(Math.min(activeIndexRef.current, drag.startIndex - 1));
        } else {
          scrollToIndex(drag.startIndex);
        }
      } else if (rect) {
        if (clientX >= rect.left + rect.width / 2) {
          scrollToIndex(drag.startIndex + 1);
        } else {
          scrollToIndex(drag.startIndex - 1);
        }
        applyNudge(clientX, rect);
      }
    },
    [applyNudge, scrollToIndex]
  );

  const handlePointerDown = (e) => {
    // Let touch/pen devices use pure native browser swiping
    if (e.pointerType !== "mouse" || e.button !== 0 || !viewportRef.current) {
      return;
    }

    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: viewportRef.current.scrollLeft,
      startIndex: activeIndexRef.current,
      didDrag: false,
    };

    clearNudge();
    shellRef.current?.classList.add("dragging");
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse" || !viewportRef.current) return;

    const drag = dragRef.current;
    if (!drag.active) {
      applyNudge(e.clientX, e.currentTarget.getBoundingClientRect());
      return;
    }

    const delta = e.clientX - drag.startX;
    if (Math.abs(delta) > 6) {
      drag.didDrag = true;
    }
    viewportRef.current.scrollLeft = drag.startScrollLeft - delta;
  };

  const handlePointerUp = (e) => {
    if (e.pointerType !== "mouse" || !dragRef.current.active) return;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    finishMouseDrag(e.clientX, e.currentTarget.getBoundingClientRect());
  };

  const handlePointerLeave = (e) => {
    if (e.pointerType !== "mouse") return;
    if (!dragRef.current.active) {
      clearNudge();
    }
  };

  const handlePointerCancel = (e) => {
    if (dragRef.current.active) {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      dragRef.current.active = false;
      shellRef.current?.classList.remove("dragging");
    }
    clearNudge();
  };

  return (
    <>
      <div ref={shellRef} className="gallery-shell">
        <div
          ref={viewportRef}
          className="gallery-viewport"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onPointerLeave={handlePointerLeave}
        >
          <div className="gallery-nudge-wrap">
            <div ref={trackRef} className="gallery-track">
              {photos.map((photo, idx) => (
                <div key={photo.src || idx} className="gallery-card">
                  <div className="img-wrapper">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading={idx < 4 ? "eager" : "lazy"}
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                  <div className="gallery-info">
                    <h4>{photo.title}</h4>
                    <p>{photo.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {maxIndex > 0 && (
        <div
          className="gallery-dots"
          role="tablist"
          aria-label="Gallery slide position"
        >
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              aria-label={`View gallery position ${idx + 1} of ${maxIndex + 1}`}
              className={`gallery-dot ${activeIndex === idx ? "active" : ""}`}
              onClick={() => scrollToIndex(idx)}
            />
          ))}
        </div>
      )}
    </>
  );
});

function ActivityCard({ item }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="activity-card">
      <div className="activity-media">
        {item.image && !imgFailed ? (
          <img
            src={item.image}
            alt={item.title}
            className="activity-media-img"
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="cred-img-fallback">
            <span className="cred-fallback-label">Photo coming soon</span>
            <span className="cred-fallback-path">{item.image}</span>
          </div>
        )}
      </div>

      <div className="activity-body">
        <div className="activity-meta">
          <span className="cred-role-tag">{item.role}</span>
          {item.date && <span className="activity-date">{item.date}</span>}
        </div>
        <h3>{item.title}</h3>
        <span className="activity-org">{item.org}</span>
        <p>{item.description}</p>
      </div>
    </article>
  );
}

function CertCard({ cert, onOpen }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      className="cert-card"
      onClick={() => onOpen(cert)}
      aria-label={`View details for ${cert.title}`}
    >
      <div className="cert-media">
        {cert.image && !imgFailed ? (
          <>
            <img
              src={cert.image}
              alt={`${cert.title} preview`}
              className="cert-media-img"
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
            />
            <span className="cert-zoom-hint">
              {cert.previewHint || "Click to enlarge"}
            </span>
          </>
        ) : (
          <div className="cred-img-fallback">
            <span className="cred-fallback-label">Add certificate image</span>
            <span className="cred-fallback-path">{cert.image}</span>
          </div>
        )}
      </div>

      <div className="cert-body">
        <div className="cert-meta">
          <span className="cred-role-tag">{cert.issuer}</span>
          <span className="activity-date">{cert.date}</span>
        </div>
        <h3>{cert.title}</h3>
        <p className="cert-skills">{cert.skills}</p>
        <span className="cert-credential">{cert.credential}</span>
      </div>
    </button>
  );
}

function CertLightbox({ cert, onClose }) {
  const hasProof = Boolean(cert.proofImage);
  const [modalView, setModalView] = useState(hasProof ? "proof" : "card");
  const [imgFailed, setImgFailed] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const closingRef = useRef(false);
  const closeTimerRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const isProofView = hasProof && modalView === "proof";
  const activeSrc = isProofView ? cert.proofImage : cert.image;

  const switchView = (mode) => {
    setModalView(mode);
    setImgFailed(false);
  };

  const requestClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setIsClosing(true);
    closeTimerRef.current = setTimeout(() => {
      onCloseRef.current();
    }, 200);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape") requestClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  return (
    <div
      className={`cert-modal-backdrop ${isClosing ? "is-closing" : ""}`}
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      <div
        className={`cert-modal ${isClosing ? "is-closing" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-modal-title"
      >
        <div className="cert-modal-header">
          <div>
            <span className="cred-role-tag">{cert.issuer}</span>
            <h3 id="cert-modal-title">{cert.title}</h3>
          </div>
          <button
            type="button"
            className="cert-modal-close"
            onClick={requestClose}
            aria-label="Close certificate preview"
          >
            ✕
          </button>
        </div>

        {hasProof && (
          <div className="cert-proof-toggle" role="tablist" aria-label="Preview mode">
            <button
              type="button"
              role="tab"
              aria-selected={isProofView}
              className={`cert-proof-tab ${isProofView ? "active" : ""}`}
              onClick={() => switchView("proof")}
            >
              Official Proof
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isProofView}
              className={`cert-proof-tab ${!isProofView ? "active" : ""}`}
              onClick={() => switchView("card")}
            >
              Summary Card
            </button>
          </div>
        )}

        <div className="cert-modal-stage">
          {activeSrc && !imgFailed ? (
            <>
              <img
                src={activeSrc}
                alt={
                  isProofView
                    ? `${cert.title} official transcript excerpt`
                    : `${cert.title} full preview`
                }
                className={`cert-modal-img ${isProofView ? "is-proof" : ""}`}
                onError={() => setImgFailed(true)}
              />
              {isProofView && cert.proofCaption && (
                <p className="cert-proof-caption">{cert.proofCaption}</p>
              )}
            </>
          ) : (
            <div className="cred-img-fallback is-modal">
              <span className="cred-fallback-label">
                {isProofView
                  ? "Proof image not found yet"
                  : "Certificate image not found yet"}
              </span>
              <span className="cred-fallback-path">
                Save it to public{activeSrc}
              </span>
            </div>
          )}
        </div>

        <div className="cert-modal-footer">
          <div className="cert-modal-info">
            <span>{cert.date}</span>
            <span aria-hidden="true">•</span>
            <span>{cert.credential}</span>
          </div>
          {cert.verifyUrl && (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noreferrer"
              className="cert-verify-btn"
            >
              Verify Credential ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState("certificates");
  const [selectedCert, setSelectedCert] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (aboutSlides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % aboutSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="portfolio-app">
      {/* Navbar */}
      <header className="navbar">
        <div className="nav-container">
          <a href="#top" className="nav-logo">
            <span className="dot" />
            {profile.brandHandle}
          </a>
          <nav className="nav-menu">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#portfolio">Credentials</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="hero-section">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container">
          <div className="hero-grid">
            <div className="hero-text">
              <div className="badge">
                <span className="badge-dot" />
                {profile.status}
              </div>
              <h1>
                {profile.heroHeadlineTop}
                <br />
                <span className="gradient-text">
                  {profile.heroHeadlineAccent}
                </span>
              </h1>
              <p className="hero-role">{profile.tagline}</p>
              <p className="hero-desc">{profile.heroSummary}</p>

              <div className="btn-row">
                <a href="#projects" className="btn btn-primary">
                  View Projects
                </a>
                <a href="#contact" className="btn btn-secondary">
                  Contact Me
                </a>
              </div>

              <div className="social-tags">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
                <span className="social-sep">•</span>
                <span>{profile.location}</span>
              </div>
            </div>

            {/* Interactive Digital Media Card (2× spin on click) */}
            <DigitalIdCard
              portrait={profile.portrait}
              name={profile.name}
              shortName={profile.shortName}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container">
          <div className="section-header">
            <span className="sub-title">{aboutContent.eyebrow}</span>
            <h2>{aboutContent.heading}</h2>
          </div>

          <div className="about-grid">
            <div className="about-bio">
              {aboutContent.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="about-slideshow-box">
              {aboutSlides.map((imgSrc, idx) => (
                <img
                  key={idx}
                  src={imgSrc}
                  alt={`Campus & journey memory ${idx + 1}`}
                  className={`about-slide-img ${
                    idx === currentSlide ? "active" : ""
                  }`}
                />
              ))}
              <div className="slideshow-edge-fade" aria-hidden="true" />
            </div>
          </div>

          <div className="education-strip">
            {aboutContent.education.map((edu, idx) => (
              <div key={idx} className="education-item">
                <span className="leadership-eyebrow">{edu.level}</span>
                <h4>{edu.school}</h4>
                <p className="edu-program">{edu.program}</p>
                <span className="edu-meta">{edu.meta}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internship Experience Section */}
      <section id="experience" className="experience-section">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container">
          <div className="section-header">
            <span className="sub-title">EXPERIENCE</span>
            <h2>TM One Internship</h2>
            <p className="section-desc">
              March – September 2026 • Six months of hands-on enterprise IT
              operations, router staging, and field support
            </p>
          </div>

          <TmOneSlider photos={tmOnePhotos} />
        </div>
      </section>

      <ProjectsSection />

      {/* Certifications, Skills & Co-Curricular Activities */}
      <section id="portfolio" className="portfolio-section">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container">
          <div className="section-header">
            <span className="sub-title">BEYOND THE CODE</span>
            <h2>Highlights</h2>
            <p className="section-desc">
              Verified certificates, core technical tools, and student
              leadership involvement.
            </p>
          </div>

          <div
            className="cred-tabs"
            role="tablist"
            aria-label="Background sections"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "certificates"}
              className={`cred-tab-btn ${
                activeTab === "certificates" ? "active" : ""
              }`}
              onClick={() => setActiveTab("certificates")}
            >
              Certs & Awards
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "skills"}
              className={`cred-tab-btn ${
                activeTab === "skills" ? "active" : ""
              }`}
              onClick={() => setActiveTab("skills")}
            >
              Tech Stack
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "activities"}
              className={`cred-tab-btn ${
                activeTab === "activities" ? "active" : ""
              }`}
              onClick={() => setActiveTab("activities")}
            >
              Co-Curricular
            </button>
          </div>

          {activeTab === "certificates" && (
            <div className="certs-grid">
              {certificates.map((cert, idx) => (
                <CertCard
                  key={idx}
                  cert={cert}
                  onOpen={(c) => setSelectedCert(c)}
                />
              ))}
            </div>
          )}

          {activeTab === "skills" && (
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div key={group.category} className="skill-card">
                  <h3>{group.category}</h3>
                  <div className="skill-pills">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "activities" && (
            <div className="activities-grid">
              {activities.map((item, idx) => (
                <ActivityCard key={idx} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Full-Size Certificate Preview Lightbox */}
      {selectedCert && (
        <CertLightbox
          key={selectedCert.title}
          cert={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="contact-box">
            <span className="sub-title">GET IN TOUCH</span>
            <h2>Let’s Talk</h2>
            <p>
              Currently based in {profile.location}. Open to entry-level roles in
              IT Operations, Networking, Cybersecurity, Software Development, or
              Data Analytics.
            </p>
            <div className="contact-info-row">
              <div className="info-card">
                <span className="info-label">Email</span>
                <a href={`mailto:${profile.email}`} className="info-value">
                  {profile.email}
                </a>
              </div>
              <div className="info-card">
                <span className="info-label">Phone</span>
                <a href={`tel:${profile.phone}`} className="info-value">
                  {profile.phone}
                </a>
              </div>
              <div className="info-card">
                <span className="info-label">LinkedIn</span>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="info-value"
                >
                  linkedin.com/in/afnanhariz ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>Built with React & Vite</p>
        </div>
      </footer>
    </div>
  );
}

export default App;