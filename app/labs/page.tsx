import { FileDown, Image as ImageIcon, Library } from "lucide-react";
import { PageIntro } from "@/components/Portfolio";
import { labResources } from "@/data/lab-resources";
import { metadata as seo } from "@/lib/seo";

const description =
  "Open the original Packet Tracer topologies, network diagrams, and PDF notes by topic.";
export const metadata = seo("Networking lab library", description, "/labs");

export default function Labs() {
  return (
    <div className="wrap page">
      <PageIntro
        section="Learning Journal"
        title="Networking lab library"
        description={description}
      />
      <div className="library">
        {labResources.map((group) => (
          <details key={group.topic}>
            <summary>
              <Library size={19} />
              {group.topic}
              <span>{group.files.length} files</span>
            </summary>
            <ul>
              {group.files.map((file) => (
                <li key={file.url}>
                  <a href={file.url} download={file.url.endsWith(".pkt")}>
                    {file.url.endsWith(".png") ? (
                      <ImageIcon size={17} />
                    ) : (
                      <FileDown size={17} />
                    )}
                    <span>{file.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}
