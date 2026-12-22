import type { NextConfig } from "next";
const oldCategories: Record<string, string> = {
  networking: "Networking and Network Security",
  "windows-server": "Windows Server and Identity",
  "penetration-testing": "Offensive Security",
  "cybersecurity-101": "Security Operations",
};
const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/resume/shashank-manognya-r.pdf",
        destination: "/resume/Resume_Shashank_SOC_Analyst.pdf",
        permanent: true,
      },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/all-posts.html", destination: "/blog", permanent: true },
      {
        source: "/web-fundamentals.html",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/networking/:folder/:file",
        destination: "/labs/networking/:folder/:file",
        permanent: true,
      },
      ...Object.entries(oldCategories).map(([old, category]) => ({
        source: "/" + old + ".html",
        destination: "/blog?category=" + encodeURIComponent(category),
        permanent: true,
      })),
      ...["networking", "windows-server", "penetration-testing"].map(
        (folder) => ({
          source: "/" + folder + "/:slug.html",
          destination: "/blog/:slug",
          permanent: true,
        }),
      ),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value:
              "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'",
          },
        ],
      },
    ];
  },
};
export default config;
