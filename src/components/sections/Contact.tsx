import { personalInfo } from "@/data/personal";

export default function Contact() {
  return (
    <section className="contact-sec" id="contact">
      <div className="wrap">
        <div className="contact-box">
          <h2>Let&apos;s build something great.</h2>
          <p>
            Currently open to work, including full-time opportunities, freelance
            projects, and collaborations — reach out through any of the channels
            below.
          </p>

          <div
            className="contact-links"
            style={{
              flexDirection: "column",
              alignItems: "flex-start",
              justifyContent: "flex-start",
            }}
          >
            <a className="btn primary" href={`mailto:${personalInfo.email}`}>
              {personalInfo.email}
            </a>
            <a
              className="btn ghost"
              href={`tel:${personalInfo.phone.replace(/\s|-/g, "")}`}
            >
              {personalInfo.phone}
            </a>
            {personalInfo.socials.map((s) => (
              <a
                key={s.label}
                className="btn ghost"
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
