import Link from "next/link";
import {
  Monitor,
  ShieldCheck,
  ScanSearch,
  ArrowRight,
  ScanLine,
  Radar,
  MapPin,
  Download,
  Mail,
  Workflow,
} from "lucide-react";
import { ProjectCard, ArticleRow, JsonLd } from "@/components/Portfolio";
import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { documents } from "@/lib/content";
import { metadata as seo, person } from "@/lib/seo";
export const metadata = seo(
  "Shashank Manognya R · SOC Analyst",
  profile.tagline,
  "/",
);
export default function Home() {
  const projects = documents("projects").filter((d) => d.meta.featured),
    posts = documents("blog").slice(0, 3);
  return (
    <>
      <JsonLd data={person()} />
      <section className="hero" id="home">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker hero-label">
              <span />
              SOC Analyst Intern · Tredence
            </p>
            <h1>
              Shashank
              <br />
              <span>Manognya R</span>
            </h1>
            <p className="role">{profile.title}</p>
            <p className="intro">{profile.introduction}</p>
            <div className="actions">
              <Link className="btn primary" href="/projects">
                Explore projects
              </Link>
              <Link className="btn" href="/resume">
                View resume
              </Link>
            </div>
            <div className="hero-social">
              <span className="home-location">
                <MapPin size={15} />
                Bengaluru
              </span>
              <a href={profile.github}>GitHub</a>
              <a href={profile.linkedin}>LinkedIn</a>
              <Link href="/contact">
                <Mail size={15} />
                Contact
              </Link>
            </div>
          </div>
          <figure className="case-cover">
            <div className="cover-header">
              <span className="cover-marker" />
              Featured investigation
            </div>
            <div
              className="signal-flow"
              role="img"
              aria-label="Windows sign-in events and Sophos endpoint alerts are correlated in Microsoft Sentinel."
            >
              <div className="signal-sources" aria-hidden="true">
                <span>
                  <Monitor />
                  Windows sign-ins
                </span>
                <span>
                  <ShieldCheck />
                  Sophos alerts
                </span>
              </div>
              <div className="signal-destination" aria-hidden="true">
                <ArrowRight className="signal-arrow" />
                <ScanSearch />
                Sentinel
              </div>
            </div>
            <figcaption>
              <p>Endpoint detection</p>
              <Link href="/projects/sentinel-sophos-edr">
                Microsoft Sentinel <em>+</em> Sophos EDR
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>
      <div className="focus-strip" id="tech-stack">
        <div className="wrap focus-items">
          {profile.tagline.split(" | ").map((t, i) => {
            const Icon = [Radar, ScanLine, Workflow][i];
            return (
              <span key={t}>
                <Icon size={22} />
                <span className="focus-text">
                  <strong>{t}</strong>
                  <small>
                    {
                      [
                        "Alert triage · Incident investigation",
                        "Rule tuning · False-positive analysis",
                        "SOAR playbooks · Log enrichment",
                      ][i]
                    }
                  </small>
                </span>
              </span>
            );
          })}
        </div>
      </div>
      <div className="wrap section" id="learning-paths">
        <div className="section-heading">
          <div>
            <h2>Selected projects</h2>
          </div>
          <Link className="text-link" href="/projects">
            All projects
          </Link>
        </div>
        <div className="cards">
          {projects.map((d) => (
            <ProjectCard key={d.meta.slug} item={d.meta} />
          ))}
        </div>
      </div>
      <section className="tinted" id="about">
        <div className="wrap section exp-grid">
          <div>
            <p className="kicker">Professional experience</p>
            <h2>{experience[0].role}</h2>
            <p className="role">{experience[0].organization}</p>
          </div>
          <div>
            <p className="lede">{experience[0].overview}</p>
            <div className="actions">
              <Link className="text-link" href="/experience">
                Explore experience
              </Link>
              <a className="text-link" href={profile.resumeUrl} download>
                <Download size={16} />
                Download resume
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap section" id="posts">
        <div className="section-heading">
          <div>
            <p className="kicker">Learning Journal</p>
            <h2>Recent lab notes</h2>
          </div>
          <Link className="text-link" href="/blog">
            Browse journal
          </Link>
        </div>
        {posts.map((d) => (
          <ArticleRow key={d.meta.slug} item={d.meta} />
        ))}
      </section>
    </>
  );
}
