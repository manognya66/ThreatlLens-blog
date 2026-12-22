import { Qualifications } from "@/components/Qualifications";
import Link from "next/link";
import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { TechnicalSkills } from "@/components/TechnicalSkills";
import { experience } from "@/data/experience";
import { documents } from "@/lib/content";
import { metadata as seo } from "@/lib/seo";
export const metadata = seo(
  "Resume",
  "Experience, technical skills, security projects, and a downloadable resume for " +
    profile.name,
  "/resume",
);
export default function Resume() {
  return (
    <div className="wrap page">
      <div className="page-intro">
        <p className="kicker">Resume</p>
        <h1>{profile.name}</h1>
        <p className="lede">{profile.title}</p>
        <a className="btn primary" download href={profile.resumeUrl}>
          <Download size={17} />
          Download PDF resume
        </a>
      </div>
      <section className="info-band">
        <h2>Professional experience</h2>
        <div>
          {experience.map((e) => (
            <div key={e.organization}>
              <h3>
                {e.role} · {e.organization}
              </h3>
              <p className="work-date">
                {e.period} · {e.location}
              </p>
              <ul className="bullets">
                {e.areas.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <TechnicalSkills />
      <section className="info-band">
        <h2>Security projects</h2>
        <div>
          {documents("projects").map(({ meta: m }) => (
            <p key={m.slug}>
              <Link href={"/projects/" + m.slug}>{m.title}</Link> · {m.status}
            </p>
          ))}
        </div>
      </section>
      <Qualifications />
    </div>
  );
}
