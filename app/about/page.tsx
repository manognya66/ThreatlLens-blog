import { Qualifications } from "@/components/Qualifications";
import { PageIntro, Tags } from "@/components/Portfolio";
import { profile } from "@/data/profile";
import { TechnicalSkills } from "@/components/TechnicalSkills";
import { experience } from "@/data/experience";
import { metadata as seo } from "@/lib/seo";
import Link from "next/link";
export const metadata = seo("About", profile.summary, "/about");
export default function About() {
  return (
    <div className="wrap page">
      <PageIntro
        section="Professional profile"
        title={profile.name}
        description={profile.summary}
      />
      <nav className="section-tabs" aria-label="Profile sections">
        <a href="#skills">Skills</a>
        <a href="#education">Education</a>
        <a href="#credentials">Certifications &amp; training</a>
      </nav>
      <section className="info-band">
        <h2>Security operations experience</h2>
        <div>
          <p>{experience[0].overview}</p>
          <Link className="text-link" href="/experience">
            Tredence internship
          </Link>
        </div>
      </section>
      <TechnicalSkills />
      <Qualifications />
      <section className="info-band">
        <h2>Areas of interest</h2>
        <Tags tags={profile.interests} className="interest-tags" />
      </section>
    </div>
  );
}
