import { Award, BookOpen, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";

export function Qualifications() {
  const education = profile.education;
  return (
    <>
      <section className="info-band" id="education">
        <h2>Education</h2>
        <div className="qualification">
          <GraduationCap aria-hidden="true" />
          <div>
            <h3>{education.degree}</h3>
            <p>
              {education.institution}, {education.location}
            </p>
            <small>
              {education.years} · CGPA {education.cgpa}
            </small>
          </div>
        </div>
      </section>
      <section className="info-band" id="credentials">
        <h2>Certifications and training</h2>
        <ul className="credentials">
          {[
            ...profile.certifications.map((item) => ({ ...item, Icon: Award })),
            ...profile.training.map((item) => ({ ...item, Icon: BookOpen })),
          ].map(({ title, provider, Icon }) => (
            <li className="qualification" key={title}>
              <Icon aria-hidden="true" />
              <div>
                <strong>{title}</strong>
                <p>{provider}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
