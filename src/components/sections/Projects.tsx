"use client";
import { useEffect, useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import ProjectCard from "@/components/ui/ProjectCard";
import Button from "@/components/ui/Button";
import { projects } from "@/data/projects";

const VISIBLE_COUNT = 4;

export default function Projects() {
  const [showModal, setShowModal] = useState(false);
  const [closing, setClosing] = useState(false);

  const visibleProjects = projects.slice(0, VISIBLE_COUNT);
  const remainingCount = projects.length - VISIBLE_COUNT;

  const closeModal = () => {
    setClosing(true);
    setTimeout(() => {
      setShowModal(false);
      setClosing(false);
    }, 200);
  };

  useEffect(() => {
    if (!showModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [showModal]);

  return (
    <section className="sec" id="projects">
      <div className="wrap">
        <div className="sec-head">
          <SectionLabel>Projects</SectionLabel>
          <h2>Selected work</h2>
        </div>

        <div className="proj-grid">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {remainingCount > 0 && (
          <div className="proj-more-wrap">
            <Button variant="ghost" onClick={() => setShowModal(true)}>
              Show all projects ({projects.length})
            </Button>
          </div>
        )}
      </div>

      {showModal && (
        <div
          className={`proj-modal-overlay ${closing ? "closing" : ""}`}
          onClick={closeModal}
        >
          <div className="proj-modal" onClick={(e) => e.stopPropagation()}>
            <div className="proj-modal-head">
              <h3>All projects ({projects.length})</h3>
              <button
                className="proj-modal-close"
                onClick={closeModal}
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="proj-modal-body">
              <div className="proj-grid">
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
