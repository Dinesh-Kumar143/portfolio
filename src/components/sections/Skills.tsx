import SectionLabel from "@/components/ui/SectionLabel";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section className="sec" id="skills">
      <div className="wrap">
        <div className="sec-head">
          <SectionLabel>Skills</SectionLabel>
          <h2>Tools I work with</h2>
        </div>

        <div className="skill-groups">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.id}>
              <h3>{group.label}</h3>
              <div className="pill-row">
                {group.skills.map((skill) => (
                  <span className="pill" key={skill.name}>
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
