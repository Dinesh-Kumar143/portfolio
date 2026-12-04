import SectionLabel from "@/components/ui/SectionLabel";
import { personalInfo } from "@/data/personal";

export default function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <div className="sec-head">
          <SectionLabel>About</SectionLabel>
          <h2>A bit about me</h2>
        </div>

        <div className="about-grid">
          <div>
            {personalInfo.aboutParagraphs.map((para, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: para }} />
            ))}
          </div>

          <div className="fact-card">
            <div className="fact-row">
              <span className="k">Experience</span>
              <span className="v">{personalInfo.stats[0]?.num ?? "1+"} years</span>
            </div>
            <div className="fact-row">
              <span className="k">Education</span>
              <span className="v">{personalInfo.education}</span>
            </div>
            <div className="fact-row">
              <span className="k">Location</span>
              <span className="v">{personalInfo.location}</span>
            </div>
            {personalInfo.socials.map((s) => (
              <div className="fact-row" key={s.label}>
                <span className="k">{s.label}</span>
                <span className="v">
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.href.replace(/^https?:\/\/(www\.)?/, "")}
                  </a>
                </span>
              </div>
            ))}
            <div className="fact-row">
              <span className="k">Email</span>
              <span className="v">
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
