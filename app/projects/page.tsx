import { PageIntro, ProjectCard } from "@/components/Portfolio";
import { documents } from "@/lib/content";
import { metadata as seo } from "@/lib/seo";
const description =
  "Security engineering project briefs covering exposure management, endpoint investigation, network telemetry, and analyst automation.";
export const metadata = seo("Security projects", description, "/projects");
export default function Projects() {
  return (
    <div className="wrap page">
      <PageIntro title="Security projects" description={description} />
      <div className="cards">
        {documents("projects").map((d) => (
          <ProjectCard item={d.meta} key={d.meta.slug} />
        ))}
      </div>
    </div>
  );
}
