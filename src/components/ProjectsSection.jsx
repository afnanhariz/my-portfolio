import { useState, useEffect, useMemo, useRef } from "react";
import { projects } from "../data/projects";
import "./ProjectsSection.css";

const CATEGORIES = [
  "All",
  "AI & Security",
  "Automation",
  "Networking",
  "Web & Web3",
];

const IconArrowUpRight = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

const IconClose = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const IconChevronLeft = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const IconChevronRight = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const IconLink = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

const IconCheck = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const IconFolder = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
  </svg>
);

const clearProjectHash = () => {
  if (window.location.hash.startsWith("#project-")) {
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  }
};

function ProjectVisual({ project, imageIndex = 0, inModal = false }) {
  const [imgFailed, setImgFailed] = useState(false);
  const currentImg = project.images?.[imageIndex];

  useEffect(() => {
    setImgFailed(false);
  }, [project.id, imageIndex]);

  if (project.visualType === "image" && currentImg?.src && !imgFailed) {
    return (
      <img
        src={currentImg.src}
        alt={currentImg.caption || `${project.title} preview`}
        className="proj-media-img"
        loading={inModal ? "eager" : "lazy"}
        onError={() => setImgFailed(true)}
      />
    );
  }

  if (project.visualType === "pipeline" && project.pipelineSteps) {
    return (
      <div className={`proj-visual-panel ${inModal ? "is-modal" : ""}`}>
        <div className="proj-flow-chips">
          {project.pipelineSteps.map((step, i) => (
            <span key={step.code} className="flow-step">
              <span className="flow-chip">{step.label}</span>
              {i < project.pipelineSteps.length - 1 && (
                <span className="flow-arrow" aria-hidden="true">
                  →
                </span>
              )}
            </span>
          ))}
        </div>
        <span className="flow-caption">
          Automated workflow · ~30 min saved daily
        </span>
      </div>
    );
  }

  if (project.visualType === "topology" && project.topologyRows) {
    return (
      <div className={`proj-visual-panel ${inModal ? "is-modal" : ""}`}>
        <div className="vlan-grid">
          {project.topologyRows.map((row) => (
            <div key={row.id} className="vlan-tile">
              <span className="vlan-id">{row.id}</span>
              <span className="vlan-name">{row.name}</span>
            </div>
          ))}
        </div>
        <span className="flow-caption">{project.topologyFoot}</span>
      </div>
    );
  }

  return (
    <div className="proj-visual-panel proj-placeholder">
      <div className="placeholder-icon">
        <IconFolder />
      </div>
      <span className="placeholder-title">
        {project.repoLabel || project.title}
      </span>
      <span className="placeholder-sub">
        {project.repoCaption ||
          (currentImg
            ? `Add ${currentImg.src} in public/images/`
            : "Project files & docs on GitHub")}
      </span>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeId, setActiveId] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const [modalImgIdx, setModalImgIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const closeBtnRef = useRef(null);
  const closingRef = useRef(false);
  const closeTimerRef = useRef(null);
  const copyTimerRef = useRef(null);
  const lastFocusedRef = useRef(null);
  const activeIndexRef = useRef(-1);
  const openProjectRef = useRef(null);
  const closeProjectRef = useRef(null);

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length };
    projects.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const activeIndex = projects.findIndex((p) => p.id === activeId);
  const activeProject = activeIndex >= 0 ? projects[activeIndex] : null;
  const isModalOpen = activeProject !== null;
  activeIndexRef.current = activeIndex;

  const openProject = (id) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    closingRef.current = false;
    setIsClosing(false);
    setActiveId(id);
    setModalImgIdx(0);
    setCopied(false);
    window.history.replaceState(null, "", `#project-${id}`);
  };

  const finishClose = () => {
    closeTimerRef.current = null;
    closingRef.current = false;
    clearProjectHash();
    setActiveId(null);
    setIsClosing(false);
    setCopied(false);
    lastFocusedRef.current?.focus?.({ preventScroll: true });
    lastFocusedRef.current = null;
  };

  const closeProject = () => {
    if (!isModalOpen || closingRef.current) return;
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    closingRef.current = true;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      finishClose();
      return;
    }

    setIsClosing(true);
    closeTimerRef.current = setTimeout(finishClose, 200);
  };

  openProjectRef.current = openProject;
  closeProjectRef.current = closeProject;

  const stepProject = (direction) => {
    if (closingRef.current) return;
    const idx = activeIndexRef.current;
    if (idx < 0) return;
    const target =
      projects[(idx + direction + projects.length) % projects.length];
    openProjectRef.current(target.id);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith("#project-")) {
      const targetId = hash.replace("#project-", "");
      if (projects.some((p) => p.id === targetId)) {
        setActiveId(targetId);
      }
    }
  }, []);

  useEffect(() => {
    if (!isModalOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeProjectRef.current();
      } else if (e.key === "ArrowLeft") {
        stepProject(-1);
      } else if (e.key === "ArrowRight") {
        stepProject(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const handleCopyLink = async () => {
    if (!activeProject || closingRef.current) return;
    const url = `${window.location.origin}${window.location.pathname}#project-${activeProject.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => {
        copyTimerRef.current = null;
        setCopied(false);
      }, 1800);
    } catch {
      window.prompt("Copy project link:", url);
    }
  };

  const hasMultipleImages = (activeProject?.images?.length || 0) > 1;

  return (
    <section id="projects" className="projects-section">
      <div className="grid-bg" aria-hidden="true" />
      <div className="container">
        <header className="projects-header">
          <span className="projects-eyebrow">Selected Work</span>
          <h2 className="projects-heading">Projects</h2>
          <p className="projects-lead">
            Software builds, automation workflows, and networking labs. Click
            any card to inspect the full case study.
          </p>
        </header>

        <nav
          className="projects-filters"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const count = categoryCounts[category] || 0;
            if (category !== "All" && count === 0) return null;
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={`proj-filter-pill ${isActive ? "is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
              >
                <span>{category}</span>
                <span className="proj-filter-count">{count}</span>
              </button>
            );
          })}
        </nav>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              className="proj-card"
              onClick={(e) => {
                lastFocusedRef.current = e.currentTarget;
                openProject(project.id);
              }}
              aria-label={`Review ${project.title}`}
            >
              <div className="proj-card-media">
                <ProjectVisual project={project} />
              </div>

              <div className="proj-card-body">
                <div className="proj-card-meta">
                  <span className="proj-type-tag">{project.type}</span>
                  {project.liveStatus && (
                    <span className="proj-live-badge">
                      <span className="proj-live-dot" aria-hidden="true" />
                      {project.liveStatus}
                    </span>
                  )}
                </div>

                <h3 className="proj-card-title">{project.title}</h3>
                <p className="proj-card-tagline">{project.tagline}</p>

                <div className="proj-card-pills">
                  {project.cardStack.map((tech) => (
                    <span key={tech} className="proj-mini-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <span className="proj-review-btn">Review Project</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className={`proj-modal-backdrop ${isClosing ? "is-closing" : ""}`}
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeProject();
          }}
        >
          <div
            className={`proj-modal ${isClosing ? "is-closing" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="proj-modal-title"
          >
            <div className="proj-modal-topbar">
              <span className="proj-modal-category">
                {activeProject.category}
              </span>

              <div className="proj-modal-controls">
                <button
                  type="button"
                  className="modal-icon-btn"
                  onClick={() => stepProject(-1)}
                  aria-label="Previous project"
                  title="Previous project (←)"
                >
                  <IconChevronLeft />
                </button>
                <button
                  type="button"
                  className="modal-icon-btn"
                  onClick={() => stepProject(1)}
                  aria-label="Next project"
                  title="Next project (→)"
                >
                  <IconChevronRight />
                </button>
                <button
                  type="button"
                  className="modal-copy-btn"
                  onClick={handleCopyLink}
                  aria-label="Copy link to this project"
                >
                  {copied ? <IconCheck /> : <IconLink />}
                  <span>{copied ? "Copied" : "Copy link"}</span>
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="modal-icon-btn"
                  onClick={closeProject}
                  aria-label="Close modal"
                  title="Close (Esc)"
                >
                  <IconClose />
                </button>
              </div>
            </div>

            <div className="proj-modal-scroll">
              <div className="proj-modal-hero">
                <h3 id="proj-modal-title" className="proj-modal-title">
                  {activeProject.title}
                </h3>
                <p className="proj-modal-summary">{activeProject.summary}</p>
              </div>

              <div className="proj-modal-media">
                <div className="proj-modal-media-frame">
                  <ProjectVisual
                    project={activeProject}
                    imageIndex={modalImgIdx}
                    inModal
                  />
                </div>
                {(activeProject.images?.[modalImgIdx]?.caption ||
                  hasMultipleImages) && (
                  <div className="proj-modal-caption-bar">
                    <span>
                      {activeProject.images?.[modalImgIdx]?.caption || ""}
                    </span>
                    {hasMultipleImages && (
                      <div className="proj-img-pager">
                        <button
                          type="button"
                          onClick={() =>
                            setModalImgIdx(
                              (i) =>
                                (i - 1 + activeProject.images.length) %
                                activeProject.images.length
                            )
                          }
                          aria-label="Previous image"
                        >
                          <IconChevronLeft />
                        </button>
                        <span>
                          {modalImgIdx + 1} / {activeProject.images.length}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setModalImgIdx(
                              (i) => (i + 1) % activeProject.images.length
                            )
                          }
                          aria-label="Next image"
                        >
                          <IconChevronRight />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <dl className="proj-modal-meta-grid">
                <div>
                  <dt>Role</dt>
                  <dd>{activeProject.role || "—"}</dd>
                </div>
                <div>
                  <dt>Type</dt>
                  <dd>{activeProject.type || "—"}</dd>
                </div>
                <div>
                  <dt>Timeline</dt>
                  <dd>{activeProject.year || "Academic / Lab"}</dd>
                </div>
                <div>
                  <dt>Highlight</dt>
                  <dd>{activeProject.keyMetric || "—"}</dd>
                </div>
              </dl>

              {(activeProject.problem || activeProject.approach) && (
                <div className="proj-modal-two-col">
                  {activeProject.problem && (
                    <div>
                      <h4 className="modal-section-label">Problem</h4>
                      <p className="modal-body-text">{activeProject.problem}</p>
                    </div>
                  )}
                  {activeProject.approach && (
                    <div>
                      <h4 className="modal-section-label">Approach</h4>
                      <p className="modal-body-text">
                        {activeProject.approach}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {activeProject.beforeAfter && (
                <div className="proj-modal-compare">
                  <div className="compare-cell">
                    <span className="modal-section-label">Before</span>
                    <p className="modal-body-text">
                      {activeProject.beforeAfter.before}
                    </p>
                  </div>
                  <div className="compare-cell compare-cell-after">
                    <span className="modal-section-label">After</span>
                    <p className="modal-body-text">
                      {activeProject.beforeAfter.after}
                    </p>
                  </div>
                </div>
              )}

              {activeProject.highlights?.length > 0 && (
                <div className="proj-modal-block">
                  <h4 className="modal-section-label">What Was Built</h4>
                  <ul className="modal-list">
                    {activeProject.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeProject.contribution && (
                <div className="proj-modal-note">
                  <span className="modal-section-label">
                    Context & Contribution
                  </span>
                  <p className="modal-body-text">
                    {activeProject.contribution}
                  </p>
                </div>
              )}

              <div className="proj-modal-block">
                <h4 className="modal-section-label">Tools & Technologies</h4>
                <div className="modal-stack-list">
                  {activeProject.techStack.map((tech) => (
                    <span key={tech} className="modal-stack-item">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="proj-modal-actions">
                <div className="modal-btn-group">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="modal-btn modal-btn-primary"
                    >
                      <span>{activeProject.liveLabel || "Live Demo"}</span>
                      <IconArrowUpRight />
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="modal-btn modal-btn-secondary"
                    >
                      <span>Source Code</span>
                      <IconArrowUpRight />
                    </a>
                  )}
                </div>
                {activeProject.liveNote && (
                  <p className="modal-live-note">{activeProject.liveNote}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}