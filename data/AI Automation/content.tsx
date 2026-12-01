export type AIAutomationSection = {
  heading: string;
  paragraphs: string[];
  items?: string[];
};

export type AIAutomationCTA = {
  label: string;
  href: string;
};

export type AIAutomationService = {
  slug: string;
  status: "available" | "coming-soon";
  name: string;
  cardTitle: string;
  cardDescription: string;
  videoUrl?: string;
  metadataTitle: string;
  metadataDescription: string;
  h1: string;
  intro: string;
  sections: AIAutomationSection[];
  ctas: AIAutomationCTA[];
};

export const aiAutomationServices: AIAutomationService[] = [
  {
    slug: "claude-capcut",
    status: "available",
    name: "Claude + CapCut Automation",
    cardTitle: "Claude + CapCut",
    cardDescription:
      "Automate supported CapCut Desktop editing workflows through Claude and the project draft structure.",
    videoUrl:
      "https://res.cloudinary.com/ph74ixid/video/upload/v1796142587/shivansh_web_devloper_ai_automation.mp4",
    metadataTitle: "Claude + CapCut Automation Developer",
    metadataDescription:
      "Hire an AI video automation developer for Claude + CapCut Desktop workflows using the CapCut draft project structure.",
    h1: "Claude + CapCut Automation for Desktop Video Workflows",
    intro:
      "I help businesses and creators build practical Claude-assisted workflows for CapCut Desktop projects. The focus is direct, repeatable project editing through CapCut's JSON draft structure rather than unnecessary GUI operation or fragile manual steps.",
    sections: [
      {
        heading: "What Claude + CapCut automation means",
        paragraphs: [
          "Claude + CapCut automation means using Claude to interpret a video production requirement, prepare the appropriate editing instructions, and modify a CapCut Desktop project through its native draft structure.",
          "This approach can support repeatable timeline setup, text and subtitle structures, reusable project patterns, and other editing operations where direct project editing is more reliable and efficient than operating the GUI.",
        ],
      },
      {
        heading: "Useful CapCut Desktop automation skills",
        paragraphs: [
          "The exact skill names and available operations must be verified against the installed CapCut version before use. Useful workflow areas include:",
        ],
        items: [
          "Project and draft structure setup",
          "Video and audio timeline placement",
          "Text, title, and lower-third structures",
          "Caption and subtitle track generation",
          "Reusable template and preset application",
          "Editing markers and project organization",
          "Export preparation and workflow handoff",
        ],
      },
      {
        heading: "What to do",
        paragraphs: [
          "Use CapCut Desktop project data as the source of truth. Keep project changes scoped, review generated structures, and preserve a restorable copy of important drafts.",
        ],
        items: [
          "Check the installed CapCut version and confirm that every automation skill is relevant to it.",
          "Close the CapCut Desktop project before Claude starts editing it.",
          "Work directly with the appropriate project `draft.json` structure.",
          "Back up the draft before making structural or timeline changes.",
          "Validate the resulting project by reopening it in CapCut after the automated edit.",
          "Keep final quality, brand, and content review with a human.",
        ],
      },
      {
        heading: "What not to do",
        paragraphs: [
          "Avoid automation steps that spend tokens recreating work, ignore CapCut's project format, or rely on a GUI workflow when direct JSON editing is appropriate.",
        ],
        items: [
          "Never use the CapCut GUI to perform a task that should be completed directly in `draft.json`.",
          "Never assume that a CapCut skill remains valid after a software update.",
          "Never use an `.srt` or `.txt` file as the source for captions in this workflow.",
          "Never edit an open CapCut project with Claude.",
          "Do not invent a JSON field or caption structure; inspect the existing draft format.",
          "Do not publish or export a generated project without validating its timeline and rendered result.",
        ],
      },
      {
        heading: "Version and relevance checks",
        paragraphs: [
          "CapCut frequently changes its features, menus, export behavior, and project structure. Every CapCut skill must be checked for version compatibility and relevance before it is used.",
          "A workflow that worked in one CapCut release may require a different structure or operation in another release. The project draft, available features, and installed software version should be verified for every implementation.",
        ],
      },
      {
        heading: "Caption and subtitle automation",
        paragraphs: [
          "Captions should be created and updated through the appropriate JSON structure inside the CapCut project.",
          "Standalone `.srt` and `.txt` caption files are not used as the editing source for this workflow. Generated caption text must be mapped into the existing draft format, checked for timing, and validated in the closed-and-reopened project.",
        ],
      },
      {
        heading: "Limitations and human review",
        paragraphs: [
          "Automation can reduce repetitive editing work, but it does not remove the need for creative judgment, caption review, brand review, or visual quality control.",
          "The final workflow should define where automated changes stop and where a person verifies timing, wording, media suitability, and export settings.",
        ],
      },
    ],
    ctas: [
      { label: "Discuss a Claude + CapCut workflow", href: "/contact" },
      {
        label: "Email about custom automation",
        href: "mailto:shivanshsingh4539@gmail.com",
      },
    ],
  },
  {
    slug: "claude-remotion",
    status: "coming-soon",
    name: "Claude + Remotion Automation",
    cardTitle: "Claude + Remotion",
    cardDescription:
      "Programmatic video workflows using reusable templates and AI-assisted content generation.",
    metadataTitle: "Claude + Remotion Automation Developer",
    metadataDescription:
      "Custom Claude and Remotion video automation workflow development.",
    h1: "Claude + Remotion Automation",
    intro:
      "Detailed Claude + Remotion workflow content will be published here when the implementation, examples, and limitations are ready.",
    sections: [],
    ctas: [
      { label: "Discuss a Remotion project", href: "/contact" },
    ],
  },
];

export const getAIAutomationService = (slug: string) =>
  aiAutomationServices.find((service) => service.slug === slug);
