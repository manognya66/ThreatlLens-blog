import { skills } from "@/data/skills";

export function TechnicalSkills() {
  return (
    <section className="info-band" id="skills">
      <h2>Technical skills</h2>
      <div>
        <p><strong>Incident response:</strong> Alert triage, log analysis, and endpoint investigation.</p>
        <p><strong>Detection engineering:</strong> Rule tuning with KQL in Microsoft Sentinel and SPL in Splunk.</p>
        <p><strong>Security automation:</strong> Python, Bash, and Shuffle SOAR.</p>
        <details className="skills-detail">
          <summary>Full skills and tools list</summary>
          <dl>
            {skills.map(({ category, items }) => (
              <div key={category}>
                <dt>{category}</dt>
                <dd>{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </section>
  );
}
