"use client";
import SectionLabel from "@/components/ui/SectionLabel";
import { experiences } from "@/data/experience";
import { useTimeline } from "@/hooks/useTimeline";

export default function Experience() {
  useTimeline();

  return (
    <section className="sec" id="experience">
      <div className="wrap">
        <div className="sec-head">
          <SectionLabel>Experience</SectionLabel>
          <h2>Where I&apos;ve worked</h2>
        </div>

        <div className="timeline">
          {experiences.map((exp) => (
            <div className="job tl-item" key={exp.id}>
              <div className="period">{exp.period}</div>
              <div className="role">{exp.role}</div>
              <div className="company">
                {exp.company} · {exp.location}
              </div>
              <ul>
                {exp.bullets.map((bullet, j) => (
                  <li key={j}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
