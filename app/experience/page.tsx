import { PageIntro } from "@/components/Portfolio";
import { experience } from "@/data/experience";
import { metadata as seo } from "@/lib/seo";
const description =
  "Professional experience in monitoring, alert investigation, and detection quality.";
export const metadata = seo("Experience", description, "/experience");
export default function Experience() {
  return (
    <div className="wrap page">
      <PageIntro title="Professional experience" description={description} />
      {experience.map((e) => (
        <section className="info-band" key={e.organization}>
          <div>
            <p className="kicker">{e.organization}</p>
            <h2>{e.role}</h2>
            <p className="work-date">
              {e.period} · {e.location}
            </p>
          </div>
          <div>
            <p className="lede">{e.overview}</p>
            <h3>Areas of work</h3>
            <ul className="bullets">
              {e.areas.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
