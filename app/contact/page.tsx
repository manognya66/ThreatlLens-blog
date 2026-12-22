import { Mail, Link2, Code2 } from "lucide-react";
import { PageIntro } from "@/components/Portfolio";
import { profile } from "@/data/profile";
import { metadata as seo } from "@/lib/seo";
const description =
  "Get in touch about security operations roles, technical writing, or a project on Threat Lens.";
export const metadata = seo("Contact", description, "/contact");
export default function Contact() {
  return (
    <div className="wrap page">
      <PageIntro
        title="Get in touch"
        section="Contact"
        description={description}
      />
      <div className="contact-grid">
        {[
          {
            name: "Email",
            value: profile.email,
            url: "mailto:shashankmanognya717@gmail.com" + profile.email,
            Icon: Mail,
          },
          {
            name: "LinkedIn",
            value: profile.name,
            url: profile.linkedin,
            Icon: Link2,
          },
          {
            name: "GitHub",
            value: "@" + new URL(profile.github).pathname.slice(1),
            url: profile.github,
            Icon: Code2,
          },
        ].map(({ name, value, url, Icon }) => (
          <a href={url} className="contact-card" key={name}>
            <Icon />
            <h2>{name}</h2>
            <span>{value}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
