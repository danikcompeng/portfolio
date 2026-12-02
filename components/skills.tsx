import { skills } from "@/content/site";

// Skills (plans/portfolio.md, round 18): six groups, a label and the items as plain text. No
// logos, bars or levels.
export function Skills() {
  return (
    <section id="skills" className="section mx-auto max-w-[var(--max)] px-[var(--gutter)]" aria-labelledby="skills-title">
      <h2 id="skills-title" tabIndex={-1} className="t-section">
        Skills
      </h2>
      <div className="skills">
        {skills.map(({ group, items }) => (
          <div key={group} className="skill-group">
            <h3 className="skill-label">{group}</h3>
            <ul className="skill-items">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
