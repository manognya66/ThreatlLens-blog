import { Award, BookOpen, GraduationCap } from "lucide-react";
import Image from "next/image";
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
          ].map(({ title, provider, Icon, badges }) => (
            <li className="qualification" key={title}>
              <Icon aria-hidden="true" />
              <div className="credential-content">
                <div>
                  <strong>{title}</strong>
                  <p>{provider}</p>
                </div>
                {badges?.length ? (
                  <div className="credential-badges">
                    {badges.map((badge) => (
                      <Image
                        className="credential-badge"
                        key={badge.src}
                        src={badge.src}
                        alt={badge.alt}
                        width={128}
                        height={128}
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
