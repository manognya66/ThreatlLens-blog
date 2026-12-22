import Link from "next/link";
import Image from "next/image";
import { BookOpen, Network } from "lucide-react";
import BlogBrowser from "@/components/BlogBrowser";
import { PageIntro } from "@/components/Portfolio";
import { documents } from "@/lib/content";
import { metadata as seo } from "@/lib/seo";

const description =
  "What I learned in the lab, from tracing packets across a network to managing Windows identities and investigating application security.";
export const metadata = seo("Learning Journal", description, "/blog");

export default function Journal() {
  const entries = documents("blog").map((doc) => doc.meta);
  const featured = entries.filter((entry) => entry.featured).slice(0, 3);
  return (
    <div className="wrap page journal-page">
      <header className="journal-cover">
        <PageIntro title="Learning Journal" description={description} />
        <Image
          src="/soc-workstation.webp"
          alt="An analyst comparing an event timeline and network activity on two monitors."
          width={1200}
          height={614}
          sizes="(max-width: 760px) 100vw, (max-width: 1280px) 50vw, 600px"
        />
      </header>
      <div className="journal-shelf">
        <section className="featured-reads">
          <h2>
            <BookOpen aria-hidden="true" size={20} /> Featured lab notes
          </h2>
          <ul>
            {featured.map((entry) => (
              <li key={entry.slug}>
                <Link href={"/blog/" + entry.slug}>{entry.title}</Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="library-card">
          <Network aria-hidden="true" size={24} />
          <h2>Networking lab library</h2>
          <p>
            Packet Tracer files, topology diagrams, and lab PDFs organized by
            topic.
          </p>
          <Link className="text-link" href="/labs">
            Explore lab resources
          </Link>
        </section>
      </div>
      <BlogBrowser items={entries} />
    </div>
  );
}
