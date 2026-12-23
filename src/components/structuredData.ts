import { type Lang, localePath } from "../i18n/ui";

interface Input {
  site: URL;
  lang: Lang;
  title: string;
  description: string;
  jobTitle: string;
  sameAs: string[];
  projects: { name: string; description: string; url: string }[];
}

export function personGraph(input: Input) {
  const home = new URL("/", input.site).toString();
  const url = new URL(localePath[input.lang], input.site).toString();
  const personId = `${home}#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${home}#website`,
        url: home,
        name: "Javier Betancourth",
        inLanguage: ["en", "es"],
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: input.title,
        description: input.description,
        inLanguage: input.lang,
        isPartOf: { "@id": `${home}#website` },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Javier Betancourth",
        jobTitle: input.jobTitle,
        description: input.description,
        url: home,
        image: new URL("/logo512.png", input.site).toString(),
        sameAs: input.sameAs,
        address: { "@type": "PostalAddress", addressCountry: "ES" },
        worksFor: {
          "@type": "Organization",
          name: "Rhino Entertainment Group",
        },
        knowsAbout: [
          "Frontend architecture",
          "Engineering management",
          "React",
          "Next.js",
          "Vue.js",
          "TypeScript",
          "Micro-frontends",
          "Design systems",
          "Web performance",
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${url}#projects`,
        itemListElement: input.projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.name,
            description: project.description,
            url: project.url,
            creator: { "@id": personId },
          },
        })),
      },
    ],
  };
}
