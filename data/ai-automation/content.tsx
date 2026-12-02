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
  status: "available" | "dummy" | "coming-soon";
  name: string;
  title?: string;
  description?: string;
  cardTitle: string;
  cardDescription: string;
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  keywordClusters?: string[];
  seoTitle?: string;
  metaDescription?: string;
  h1: string;
  h2Sections?: string[];
  h3Subsections?: string[];
  hero?: string;
  problems?: string[];
  solutions?: string[];
  features?: string[];
  benefits?: string[];
  process?: string[];
  useCases?: string[];
  targetAudience?: string[];
  faqs?: { question: string; answer: string }[];
  internalLinks?: { label: string; href: string }[];
  breadcrumbs?: { label: string; href: string }[];
  relatedServices?: string[];
  videoUrl?: string;
  metadataTitle: string;
  metadataDescription: string;
  intro: string;
  sections: AIAutomationSection[];
  ctas: AIAutomationCTA[];
  isDummy?: boolean;
};

export const aiAutomationServices: AIAutomationService[] = [
  {
    slug: "capcut-automation",
    status: "available",
    name: "Claude + CapCut Automation",
    title: "CapCut Automation Services",
    description:
      "Claude-assisted CapCut Desktop automation workflows for repeatable, structured video editing.",
    cardTitle: "Claude + CapCut",
    cardDescription:
      "Automate supported CapCut Desktop editing workflows through Claude and the project draft structure.",
    primaryKeyword: "CapCut Automation Developer",
    secondaryKeywords: [
      "Claude CapCut Automation",
      "CapCut Editing Automation",
      "Automated Captions Workflow",
      "CapCut Draft JSON",
      "CapCut Version Compatibility",
    ],
    keywordClusters: [
      "CapCut Desktop automation",
      "Claude and CapCut workflow",
      "automated CapCut captions",
      "Claude CapCut integration errors",
      "CapCut GUI automation alternatives",
      "CapCut draft troubleshooting",
      "CapCut font compatibility",
      "safe CapCut project editing",
    ],
    seoTitle: "Claude + CapCut Automation Developer",
    metaDescription:
      "Hire an AI video automation developer for Claude + CapCut Desktop workflows using the CapCut draft project structure.",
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
        heading: "Common mistakes when using Claude for CapCut automation",
        paragraphs: [
          "Most Claude + CapCut problems come from choosing the wrong editing method, relying on outdated assumptions, or modifying project files without enough verification.",
          "The most reliable approach is to match the task to the correct CapCut capability: use direct draft-data editing for text, captions, timeline structures, and typography, while reserving GUI automation or proprietary CapCut features for work that requires them.",
        ],
        items: [
          "Using mouse and screen-coordinate automation for an editing task that can be completed directly in `draft_content.json`.",
          "Running or editing a CapCut project while it is open in the application.",
          "Assuming a skill tested with one CapCut release will work without changes in every future release.",
          "Keeping hardcoded screen positions, menu offsets, or button locations in a workflow.",
          "Trying to replace an entire project folder instead of carefully updating the relevant draft file.",
          "Using `.srt` or `.txt` files as the source of truth for a workflow that requires native text and timeline structures.",
          "Skipping a backup before a structural edit to the draft.",
          "Publishing or exporting without reopening the project and checking the rendered result.",
        ],
      },
      {
        heading: "CapCut version mismatch and compatibility problems",
        paragraphs: [
          "CapCut Desktop can change its interface, menus, export behavior, and project structure across releases. A workflow documented for CapCut 9.4.0.4015 can behave differently on a later installation such as 9.9.0.4252.",
          "In a real project workflow, the mismatch occurred because GUI automation was calibrated against a 9.4.0.4015 interface, while the user's system had launched 9.9.0.4252. Hardcoded button positions and coordinate offsets were no longer reliable after the interface changed.",
          "These version numbers describe compatibility observed in a specific workflow. They should not be treated as claims that every 9.4 or 9.9 release is the latest, oldest, or universally supported version. The installed CapCut version should be verified before each implementation.",
        ],
        items: [
          "Record the exact CapCut version currently installed.",
          "Inspect the target draft structure instead of assuming that UI elements remain in the same position.",
          "Avoid workflows that depend on hardcoded pixels or menu coordinates.",
          "Test text, caption, timeline, font, and export behavior after any CapCut update.",
          "Abandon or revise automation steps that no longer match the installed project format.",
        ],
      },
      {
        heading: "Claude + CapCut integration errors and troubleshooting",
        paragraphs: [
          "Claude + CapCut integration problems are easier to resolve when the failure is separated into an interface problem, a project-data problem, a font problem, or an export problem.",
          "For background editing, inspect the existing `draft_content.json` and make a focused, schema-compliant change. Do not launch CapCut or duplicate the project unless the task requires a GUI-only CapCut feature.",
        ],
        items: [
          "If CapCut launches unnecessarily: stop the GUI automation and inspect the draft JSON for a background-safe edit.",
          "If captions do not appear: verify that native text tracks and text materials exist in the correct draft structures.",
          "If editing changes are not visible: close the project before editing and reopen it only after the JSON change is complete.",
          "If the project structure looks incompatible: inspect the installed draft format and adapt to the fields already present instead of inventing fields.",
          "If text styling is wrong: verify rich-text character ranges, font references, and existing style structures.",
          "If export or preview differs: reopen the project and check media, timeline timing, fonts, and export settings manually.",
          "If unrelated files change: stop the workflow and restore the single-file backup; do not continue by replacing the entire project folder.",
        ],
      },
      {
        heading: "GUI automation or draft JSON: which method should you use?",
        paragraphs: [
          "Claude + CapCut automation should use the least fragile method that still produces a reliable result. GUI automation is useful for proprietary CapCut features, but it is wasteful for structured text and caption changes.",
          "Direct `draft_content.json` editing can add native text layers, work in the background, and avoid repeated mouse movements or coordinate failures. It should be used without guessing the project schema.",
        ],
        items: [
          "Use draft JSON editing for text tracks, subtitles, caption data, typography structures, timeline queries, and repeatable project edits.",
          "Use the CapCut GUI for proprietary AI features such as live background removal or matting, stabilization, vocal isolation, demonstrations, and final GPU export.",
          "Use dynamic project inspection instead of fixed coordinates for background editing.",
          "Keep the existing project in place and avoid full-project duplication when only one file needs to change.",
        ],
      },
      {
        heading: "Missing Anton fonts and other CapCut font problems",
        paragraphs: [
          "A font that is missing from Windows' global `C:\\Windows\\Fonts` directory may still be downloaded and cached inside CapCut. The font is then referenced through a project or application cache rather than installed as a normal system font.",
          "For example, Anton and related custom font files may exist under CapCut's local user cache. The correct cache path should be inspected and verified before it is added to a project style reference.",
        ],
        items: [
          "Search `AppData\\Local\\CapCut\\User Data\\Cache` for the exact downloaded font file.",
          "Use the resolved font path inside the CapCut rich-text style structure.",
          "Pair custom fonts with a verified system fallback, such as a confirmed Windows font, for italic or secondary text.",
          "Do not assume that every font name automatically maps to an installed file.",
          "Reopen the project and confirm that the intended font renders correctly.",
        ],
      },
      {
        heading: "How to edit a CapCut project safely",
        paragraphs: [
          "Safe Claude + CapCut automation works directly on the existing project without cloning it or changing unrelated media, caches, or project settings.",
          "Before changing `draft_content.json`, create a clearly named backup of that one file. A timestamp or a short description such as `draft_content.json.pre_caption_backup` makes the backup easy to identify.",
        ],
        items: [
          "Close the CapCut project before editing its draft files.",
          "Create a single-file backup of `draft_content.json`.",
          "Inspect the existing tracks and materials before adding text or captions.",
          "Change only the fields required for the requested edit.",
          "Leave unrelated assets and cache directories untouched.",
          "Reopen CapCut and validate the timeline, text, timing, formatting, and output.",
        ],
      },
      {
        heading: "Troubleshooting Claude + CapCut captions",
        paragraphs: [
          "Caption automation can fail when Claude creates a file that looks valid but does not match CapCut's native text-track schema. Caption text, timing, character ranges, and font styles must be represented in the existing draft structure.",
          "A project-only solution is safer than generating an external subtitle file. Inspect the project's current text tracks and text materials, then add or update native content that CapCut can read and display.",
        ],
        items: [
          "Do not use `.srt` or `.txt` as the source of truth for native CapCut captions.",
          "Use the project's existing text and animation structures as the format reference.",
          "Verify the timing, text ranges, styles, and track placement.",
          "Check that each caption remains editable after reopening the draft.",
          "Preview the full timeline before exporting to catch clipped or misplaced text.",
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
    slug: "automated-video-editing",
    status: "available",
    name: "Automated Video Editing",
    title: "Automated Video Editing Services",
    description:
      "Custom automated video editing workflows for repeatable, template-based production.",
    cardTitle: "Automated Video Editing",
    cardDescription:
      "Build repeatable editing workflows for video assembly, captions, branding, and exports.",
    primaryKeyword: "Automated Video Editing Services",
    secondaryKeywords: [
      "Automate Video Editing Workflow",
      "Video Editing Automation",
      "Template-Based Video Editing",
    ],
    keywordClusters: [
      "automated video editing",
      "video editing workflow automation",
      "repeatable video editing",
      "automated captions and exports",
    ],
    seoTitle: "Automated Video Editing Services",
    metaDescription:
      "Custom automated video editing workflows for templates, captions, formatting, review, and export.",
    h1: "Automated Video Editing Services",
    hero:
      "Turn recurring editing tasks into a structured workflow that uses approved templates, organized media, clear review points, and repeatable export settings.",
    problems: [
      "Editors repeatedly assemble similar videos, apply the same captions, resize formats, and prepare exports.",
      "Production quality can vary when several people follow separate manual processes.",
      "Small changes such as a new logo or call to action take time to apply across a large batch of videos.",
    ],
    solutions: [
      "Define a repeatable editing process around templates, input data, media folders, approval rules, and export requirements.",
      "Automate the predictable parts of video assembly while keeping brand and content review under human control.",
      "Build the workflow around the final formats and publishing requirements instead of a one-size-fits-all editor.",
    ],
    features: [
      "Template-driven video assembly",
      "Automatic captions and text formatting",
      "Logo, lower-third, and brand placement",
      "Landscape, square, and vertical exports",
      "Structured review and approval handoffs",
      "Repeatable output presets",
    ],
    benefits: [
      "Shorter editing cycles for recurring video formats",
      "More consistent branding and layout",
      "Less manual work in each new production",
      "An easier process for teams creating videos in batches",
    ],
    process: [
      "Discover the current editing process and output requirements",
      "Map the repeatable steps and quality-control checkpoints",
      "Build and connect the editing workflow",
      "Review, test, document, and hand over the workflow",
    ],
    useCases: ["Campaign videos", "Product videos", "Repurposed social content"],
    targetAudience: ["Agencies", "Content teams", "Creators"],
    faqs: [
      {
        question: "What can automated video editing handle?",
        answer:
          "It can handle repeatable tasks such as template assembly, adding approved text and branding, generating captions, resizing formats, organizing media, and preparing exports. Creative decisions and final quality checks can remain with a person.",
      },
      {
        question: "Can the workflow use my existing video templates?",
        answer:
          "Yes. Where the template is available in a compatible format or can be recreated with the project tools, existing branding and layout preferences can be used as the basis for the workflow.",
      },
      {
        question: "What information is needed before automation is built?",
        answer:
          "A useful starting point is your source footage, brand assets, sample outputs, editing rules, target formats, export settings, and the points where approval is required.",
      },
      {
        question: "Does automated video editing require manual review?",
        answer:
          "For most professional workflows, a final review is recommended. Human review helps catch incorrect wording, unsuitable clips, caption timing issues, and brand or visual quality problems.",
      },
    ],
    internalLinks: [
      { label: "AI Video Automation", href: "/services/ai-video-automation" },
      { label: "Claude + CapCut Automation", href: "/services/ai-video-automation/capcut-automation" },
    ],
    ctas: [{ label: "Discuss this workflow", href: "/contact" }],
    metadataTitle: "Automated Video Editing Services",
    metadataDescription:
      "Custom automated video editing workflows for templates, captions, formatting, review, and export.",
    intro:
      "Automated video editing is best suited to clear, repeatable production requirements. A structured workflow can assemble, format, and prepare videos consistently while leaving important creative decisions in the right hands.",
    sections: [
      {
        heading: "What an automated video editing workflow includes",
        paragraphs: [
          "A complete workflow starts with the inputs and ends with an output that is ready for review or publishing. Inputs may include raw footage, scripts, interview clips, product images, brand assets, captions, and predefined templates.",
          "The editing system applies the agreed structure, then produces an output using repeatable formatting and export settings. The exact implementation depends on the editing tools and project formats already in use.",
        ],
      },
      {
        heading: "When automated video editing makes sense",
        paragraphs: [
          "Automation is most useful when the same type of video is produced repeatedly and many steps follow a predictable pattern. This includes weekly campaign videos, product explainers, testimonial edits, short-form repurposing, and recurring branded content.",
          "A highly customized creative edit may still require hands-on editing. Automation works best when the template and quality rules are clear enough to make repeatable decisions.",
        ],
      },
    ],
  },
  {
    slug: "ai-reels-automation",
    status: "available",
    name: "AI Reels Automation",
    title: "AI Reels Automation Services",
    description:
      "Automate repeatable short-form reels production from approved video, captions, and brand templates.",
    cardTitle: "AI Reels Automation",
    cardDescription:
      "Create consistent vertical reels with structured captions, branding, cropping, and exports.",
    primaryKeyword: "AI Reels Automation",
    secondaryKeywords: [
      "Automate Reels Creation",
      "Automated Reels Editing",
      "AI Short-Form Video Automation",
    ],
    keywordClusters: [
      "AI reels automation",
      "automate reels creation",
      "vertical video automation",
      "short-form video workflow",
    ],
    seoTitle: "AI Reels Automation",
    metaDescription:
      "Automate reels production with repeatable vertical formatting, captions, branding, and review workflows.",
    h1: "AI Reels Automation",
    hero:
      "Turn existing interviews, podcasts, campaigns, or product footage into repeatable short-form reels with consistent captions, framing, branding, and export formats.",
    problems: [
      "A long video often needs to be reviewed, clipped, cropped, captioned, and exported several times.",
      "Short-form layouts can vary when different editors apply captions or branding manually.",
      "Publishing on more than one platform adds repeated resizing and formatting work.",
    ],
    solutions: [
      "Define reusable reel templates and clip-selection rules.",
      "Automate vertical framing, caption placement, brand elements, and output naming.",
      "Keep final clip approval and wording review as part of the workflow.",
    ],
    features: [
      "Vertical 9:16 and platform-ready formatting",
      "Transcript-assisted clipping",
      "Animated or static captions",
      "Reusable intro, outro, and branding elements",
      "Safe-area and crop settings",
      "Batch export support",
    ],
    benefits: [
      "More efficient repurposing of existing footage",
      "Consistent reel layout across a content series",
      "Less repeated manual formatting",
      "A clearer process for preparing and approving clips",
    ],
    process: [
      "Collect the source media and reel requirements",
      "Select useful moments and prepare templates",
      "Generate the short-form outputs",
      "Review wording, timing, and visual quality",
    ],
    useCases: ["Podcast clips", "Campaign clips", "Creator content"],
    targetAudience: ["Creators", "Social teams", "Agencies"],
    faqs: [
      {
        question: "What footage can be used to create reels?",
        answer:
          "Reels can be prepared from interviews, podcasts, webinars, product demonstrations, promotional videos, testimonials, or any source footage that contains usable moments.",
      },
      {
        question: "Can the workflow support different reel formats?",
        answer:
          "Yes. Templates can be designed for vertical reels, short ads, quote clips, podcast clips, or other recurring formats, with separate export settings where needed.",
      },
      {
        question: "Are captions added automatically?",
        answer:
          "Caption generation can be included in the workflow, but wording and timing should be reviewed before publication because transcription and source audio quality can affect accuracy.",
      },
      {
        question: "Can reels be prepared for multiple platforms?",
        answer:
          "They can be exported in different dimensions and naming formats for supported platforms. The exact workflow depends on the required aspect ratios and publishing methods.",
      },
    ],
    internalLinks: [
      { label: "AI Video Automation", href: "/services/ai-video-automation" },
      { label: "Podcast to Shorts", href: "/services/ai-video-automation/podcast-to-shorts" },
    ],
    ctas: [{ label: "Discuss reels automation", href: "/contact" }],
    metadataTitle: "AI Reels Automation",
    metadataDescription:
      "Automate reels production with repeatable vertical formatting, captions, branding, and review workflows.",
    intro:
      "AI reels automation is useful when a team needs to turn approved source footage into multiple short-form videos without rebuilding the same layout and formatting repeatedly.",
    sections: [
      {
        heading: "How reels automation works",
        paragraphs: [
          "The workflow begins with source footage and a defined reel format. It then identifies or receives the chosen clips, applies approved captions and brand elements, adjusts framing for the vertical canvas, and prepares the final output.",
          "The exact clip-selection method depends on the project. It may use transcripts, timestamps, scripts, editing rules, or a human-selected moment.",
        ],
      },
      {
        heading: "A consistent process for short-form video",
        paragraphs: [
          "Reusable templates help keep fonts, colors, safe areas, logos, captions, and openings consistent across every reel. Output names and folders can also be structured for faster review and publishing.",
          "Final approval remains important because a technically correct clip can still contain an unclear sentence, unsuitable moment, or visual that is not ready to publish.",
        ],
      },
    ],
  },
  {
    slug: "podcast-to-shorts",
    status: "available",
    name: "Podcast to Shorts Automation",
    title: "Podcast to Shorts Automation Service",
    description:
      "Convert podcast recordings into repeatable short-form clips with transcripts, captions, framing, and export workflows.",
    cardTitle: "Podcast to Shorts",
    cardDescription:
      "Turn interviews and podcast episodes into structured short clips for social channels.",
    primaryKeyword: "Podcast to Shorts Automation Service",
    secondaryKeywords: [
      "Podcast Clip Automation",
      "Podcast Video Repurposing",
      "Podcast Short-Form Editing",
    ],
    keywordClusters: [
      "podcast to shorts",
      "podcast clip automation",
      "podcast video repurposing",
      "automated podcast clips",
    ],
    seoTitle: "Podcast to Shorts Automation Service",
    metaDescription:
      "Automate podcast-to-shorts workflows with transcripts, clip selection, captions, branding, and vertical exports.",
    h1: "Podcast to Shorts Automation Service",
    hero:
      "Convert full podcast recordings into clear, branded short-form clips using structured transcription, clip selection, captioning, and vertical export workflows.",
    problems: [
      "Reviewing a complete episode to find useful moments can take several hours.",
      "Each selected clip must be trimmed, captioned, framed, and exported consistently.",
      "A growing video archive can contain many useful moments that are never repurposed.",
    ],
    solutions: [
      "Create a transcript-assisted process for identifying, trimming, and organizing useful moments.",
      "Apply consistent speaker framing, captions, branding, and output settings.",
      "Include a review step before clips are approved for publishing.",
    ],
    features: [
      "Transcript-based clip preparation",
      "Speaker and layout detection",
      "Word-level or sentence-level captions",
      "Vertical video formatting",
      "Brand colors and lower thirds",
      "Batch export and organized filenames",
    ],
    benefits: [
      "More reuse from every podcast episode",
      "A repeatable short-form production process",
      "Consistent captions and visual branding",
      "Less time spent preparing the same clip formats repeatedly",
    ],
    process: [
      "Prepare the podcast recording and transcript",
      "Select suitable moments or accept editing timestamps",
      "Create clips with captions and branding",
      "Review, adjust, and approve the final outputs",
    ],
    useCases: ["Interview podcasts", "Solo shows", "Video podcasts"],
    targetAudience: ["Podcasters", "Podcast agencies", "Media teams"],
    faqs: [
      {
        question: "How are podcast clips selected?",
        answer:
          "Clips can be selected from timestamps provided by a person, a transcript-based process, or editing rules agreed before implementation. High-quality selection usually combines useful context with editorial review.",
      },
      {
        question: "Is a transcript required?",
        answer:
          "A transcript is useful for searching, caption preparation, and identifying topics. Some clip-selection methods work with timestamps or source video alone, depending on the workflow.",
      },
      {
        question: "How many clips can come from one podcast?",
        answer:
          "The number depends on episode length, topic changes, speaking patterns, and the minimum clip duration. It is better to define useful editorial criteria than to generate as many clips as possible.",
      },
      {
        question: "Can the workflow handle multiple speakers?",
        answer:
          "It can support multiple speakers through layout rules, source tracks, or active-speaker positioning where the available footage supports that setup.",
      },
      {
        question: "Are every generated clip ready to publish?",
        answer:
          "No clip should be considered final without a review of context, wording, timing, captions, and visuals. Automation reduces repetitive editing, but editorial judgment remains important.",
      },
    ],
    internalLinks: [
      { label: "AI Video Automation", href: "/services/ai-video-automation" },
      { label: "AI Reels Automation", href: "/services/ai-video-automation/ai-reels-automation" },
    ],
    ctas: [{ label: "Discuss podcast automation", href: "/contact" }],
    metadataTitle: "Podcast to Shorts Automation Service",
    metadataDescription:
      "Automate podcast-to-shorts workflows with transcripts, clip selection, captions, branding, and vertical exports.",
    intro:
      "A podcast may contain many useful ideas, but finding, clipping, formatting, and exporting those moments is repetitive work. A structured podcast-to-shorts workflow makes the process consistent and easier to review.",
    sections: [
      {
        heading: "Turning a podcast recording into short videos",
        paragraphs: [
          "The process usually begins with the full video or audio recording and, when available, a transcript. Useful moments are identified with timestamps or editorial rules, then prepared as independent clips.",
          "Each clip can receive the same framing, caption style, speaker layout, brand treatment, and export settings. This makes repeated episode repurposing more predictable.",
        ],
      },
      {
        heading: "Reviewing context and clip quality",
        paragraphs: [
          "A short section is only useful if it communicates a clear idea on its own. The transcript, timing, surrounding context, and visual source should be checked before a clip is published.",
          "Automation can shorten preparation time, but a person should approve potentially sensitive claims, jokes, unfinished sentences, speaker names, or captions that could change the meaning.",
        ],
      },
    ],
  },
  {
    slug: "youtube-video-automation",
    status: "available",
    name: "YouTube Video Automation",
    title: "YouTube Video Automation Workflow",
    description:
      "Build repeatable YouTube production workflows for editing, packaging, repurposing, and publishing handoffs.",
    cardTitle: "YouTube Video Automation",
    cardDescription:
      "Automate recurring YouTube editing and repurposing tasks while keeping publishing decisions controlled.",
    primaryKeyword: "YouTube Video Automation Workflow",
    secondaryKeywords: [
      "YouTube Automation Services",
      "YouTube Video Editing Automation",
      "YouTube Content Repurposing",
    ],
    keywordClusters: [
      "YouTube video automation",
      "YouTube production workflow",
      "automated YouTube editing",
      "YouTube video repurposing",
    ],
    seoTitle: "YouTube Video Automation Workflow",
    metaDescription:
      "Custom YouTube video automation for editing, templates, metadata preparation, short-form repurposing, and publishing workflows.",
    h1: "YouTube Video Automation Workflow",
    hero:
      "Reduce repetitive YouTube production work through connected workflows for editing, brand templates, metadata preparation, clip repurposing, and publishing handoffs.",
    problems: [
      "A YouTube video requires editing, thumbnails or opening templates, descriptions, clips, exports, and publishing preparation.",
      "Repeated series follow the same structure but still require manual setup.",
      "Long-form videos often create useful short-form content that is never extracted consistently.",
    ],
    solutions: [
      "Build reusable templates around the channel's format and brand.",
      "Connect approved scripts, media, editing steps, metadata fields, and outputs.",
      "Create clear checkpoints before uploads or scheduled publishing.",
    ],
    features: [
      "Repeatable edit sequences",
      "Intro, outro, and lower-third templates",
      "Long-form to short-form repurposing",
      "Caption and transcript workflows",
      "Metadata and description preparation",
      "Publishing checklists and handoffs",
    ],
    benefits: [
      "More consistent production across an ongoing series",
      "Less repeated setup for common video sections",
      "Better reuse of existing videos and assets",
      "A more organized review and publishing process",
    ],
    process: [
      "Map the channel's existing production process",
      "Create or integrate reusable editing templates",
      "Automate preparation and output tasks",
      "Review before upload or publishing",
    ],
    useCases: ["Tutorial channels", "Business channels", "Creator channels"],
    targetAudience: ["YouTube creators", "Agencies", "Media teams"],
    faqs: [
      {
        question: "What can be included in a YouTube automation workflow?",
        answer:
          "A workflow can include recurring edit structures, captions, intros and outros, short-form clips, metadata drafts, file naming, thumbnail handoffs, and publishing checklists.",
      },
      {
        question: "Can it create a complete YouTube video?",
        answer:
          "It can create repeatable parts of a video or complete videos where scripts, media, templates, and output rules are already defined. The level of automation depends on the requested content and production quality.",
      },
      {
        question: "Can metadata be prepared automatically?",
        answer:
          "Titles, descriptions, chapters, tags, and publishing notes can be prepared from structured inputs or approved templates. These drafts should be reviewed before publishing.",
      },
      {
        question: "Does it publish videos without human approval?",
        answer:
          "Publishing can be automated, but many businesses prefer a review checkpoint for the final video, description, thumbnail, claims, and scheduling.",
      },
    ],
    internalLinks: [
      { label: "AI Video Automation", href: "/services/ai-video-automation" },
      { label: "AI Reels Automation", href: "/services/ai-video-automation/ai-reels-automation" },
    ],
    ctas: [{ label: "Discuss YouTube automation", href: "/contact" }],
    metadataTitle: "YouTube Video Automation Workflow",
    metadataDescription:
      "Custom YouTube video automation for editing, templates, metadata preparation, short-form repurposing, and publishing workflows.",
    intro:
      "YouTube automation is most useful when a channel has recognizable formats and repeated production tasks. A structured workflow connects the editing, packaging, repurposing, and review stages instead of treating each video as a completely separate project.",
    sections: [
      {
        heading: "Automating repeatable YouTube production",
        paragraphs: [
          "The workflow may organize scripts and media, apply a series template, prepare standard captions and lower thirds, export the main video, and create short clips from selected moments.",
          "It can also prepare metadata fields and publishing notes from structured information. This does not remove the need to verify accuracy, positioning, and the final creative result.",
        ],
      },
      {
        heading: "A controlled workflow for long-form and short-form video",
        paragraphs: [
          "A strong YouTube workflow keeps long-form and short-form output connected. The source episode can supply clips for reels, shorts, highlights, and promotional posts without creating separate editing processes for each format.",
          "Publishing permissions, platform accounts, approvals, and scheduled uploads should be clearly defined before automation is connected.",
        ],
      },
    ],
  },
  {
    slug: "ai-broll-automation",
    status: "available",
    name: "AI B-roll Automation",
    title: "AI B-roll Automation",
    description:
      "Match scripts with suitable B-roll, organize approved media, and prepare repeatable visual sequences.",
    cardTitle: "AI B-roll Automation",
    cardDescription:
      "Connect scripts and media libraries to make B-roll placement more organized and repeatable.",
    primaryKeyword: "AI B-roll Automation",
    secondaryKeywords: [
      "Automated B-roll Workflow",
      "AI B-roll Selection",
      "Script to B-roll Automation",
    ],
    keywordClusters: [
      "AI B-roll automation",
      "automated B-roll selection",
      "script to B-roll workflow",
      "B-roll media organization",
    ],
    seoTitle: "AI B-roll Automation",
    metaDescription:
      "Automate script-to-B-roll preparation with approved media libraries, visual matching, timeline suggestions, and review.",
    h1: "AI B-roll Automation",
    hero:
      "Organize approved footage and prepare script-aligned visual suggestions so editors spend less time searching for assets and can review a structured timeline faster.",
    problems: [
      "An editor may search a large media library repeatedly for the same types of footage.",
      "Matching words in a script with suitable visuals can take significant preparation time.",
      "Unapproved or wrongly licensed footage can enter a project when media selection is not controlled.",
    ],
    solutions: [
      "Structure the available media library with useful folders, metadata, or tags.",
      "Compare script sections with approved clips or image sources.",
      "Create suggested timeline placements for review instead of publishing an unsupervised final edit.",
    ],
    features: [
      "Script and scene analysis",
      "Approved media library search",
      "Image and clip matching suggestions",
      "Timeline placement recommendations",
      "Stock, brand, or generated-media workflows",
      "Review and replacement controls",
    ],
    benefits: [
      "Faster preparation of an editing timeline",
      "Better reuse of existing media assets",
      "More consistent visual treatment",
      "Clearer control over the footage that is allowed in a project",
    ],
    process: [
      "Analyze the script and available media",
      "Match relevant visual candidates",
      "Place suggestions on a timeline",
      "Review suitability and licensing",
    ],
    useCases: ["Explainer videos", "Product videos", "Educational content"],
    targetAudience: ["Video editors", "Agencies", "Content teams"],
    faqs: [
      {
        question: "How is B-roll matched to a script?",
        answer:
          "The script can be divided into topics or scenes, then compared with tags, transcripts, descriptions, or visual metadata in an approved media library.",
      },
      {
        question: "Can it use my existing footage?",
        answer:
          "Yes. Existing footage is often the best starting point because it can be organized and reused without introducing additional licensing or brand concerns.",
      },
      {
        question: "Does AI B-roll automation choose footage automatically?",
        answer:
          "It can prepare ranked suggestions or timeline placements, but a final editor or reviewer should decide whether a visual is accurate and appropriate.",
      },
      {
        question: "How are licensing and usage rights handled?",
        answer:
          "The workflow should include only footage and sources whose usage rights have been verified. External or generated media should be reviewed against the project's licensing requirements.",
      },
    ],
    internalLinks: [
      { label: "AI Video Automation", href: "/services/ai-video-automation" },
      { label: "Automated Video Editing", href: "/services/ai-video-automation/automated-video-editing" },
    ],
    ctas: [{ label: "Discuss B-roll automation", href: "/contact" }],
    metadataTitle: "AI B-roll Automation",
    metadataDescription:
      "Automate script-to-B-roll preparation with approved media libraries, visual matching, timeline suggestions, and review.",
    intro:
      "B-roll automation is useful when a team already has a media library or approved footage sources and needs to place the right visuals alongside a script more consistently.",
    sections: [
      {
        heading: "From script sections to visual suggestions",
        paragraphs: [
          "A script can be divided into scenes or topics and matched with existing footage through descriptions, transcripts, tags, or visual metadata. The workflow can then suggest timeline positions for the editor to review.",
          "The aim is not to remove editorial judgment. It is to reduce the time spent searching, checking folders, and repeatedly placing similar types of footage.",
        ],
      },
      {
        heading: "Using approved and licensed media",
        paragraphs: [
          "Brand footage, product recordings, internal photos, and licensed stock media can be included in separate source groups. This helps keep visual selection inside an approved media policy.",
          "AI-generated or externally sourced material should not enter the workflow until its quality, relevance, and usage rights have been checked.",
        ],
      },
    ],
  },
  {
    slug: "claude-remotion",
    status: "available",
    name: "Claude + Remotion Automation",
    title: "Claude + Remotion Video Automation",
    description:
      "Claude-assisted Remotion development for reusable, programmatic, and scalable video-generation workflows.",
    cardTitle: "Claude + Remotion",
    cardDescription:
      "Build automated video-generation workflows with Remotion, reusable compositions, FFmpeg, and cloud rendering.",
    primaryKeyword: "Claude Remotion Developer",
    secondaryKeywords: [
      "Remotion Automation Developer",
      "Automated Video Generation",
      "Programmatic Video Creation",
      "Remotion Video Workflow",
    ],
    keywordClusters: [
      "Claude Remotion automation",
      "Claude Remotion developer",
      "Remotion video automation",
      "programmatic video generation",
      "Remotion server-side rendering",
      "Remotion FFmpeg workflow",
    ],
    seoTitle: "Claude + Remotion Developer for Video Automation",
    metaDescription:
      "Hire a Claude + Remotion developer for reusable programmatic videos, FFmpeg processing, cloud rendering, and automated publishing workflows.",
    h1: "Claude + Remotion Developer for Automated Video Generation",
    hero:
      "Build repeatable video-production systems with Claude, Remotion, reusable React compositions, FFmpeg media processing, and server-side rendering infrastructure.",
    problems: [
      "Creating the same video structure many times by hand requires repeated editing and increases the chance of inconsistent output.",
      "Data, text, brand elements, and media often need to be combined into many slightly different videos.",
      "Large render queues require infrastructure and a controlled process rather than a desktop editing workflow.",
    ],
    solutions: [
      "Use Claude to help define, generate, and maintain reusable Remotion compositions from structured inputs.",
      "Use Remotion to build the video layout, animation, timing, and rendering logic in code.",
      "Connect FFmpeg, cloud rendering, storage, validation, and publishing services where they are needed.",
    ],
    features: [
      "Reusable React-based Remotion compositions",
      "Data-driven text, charts, maps, images, and audio",
      "Server-side rendering and cloud render queues",
      "AWS Lambda or other deployment options",
      "FFmpeg-backed media processing",
      "Rendering validation and output management",
      "Publishing and scheduling integrations",
    ],
    benefits: [
      "Repeatable output from reusable templates",
      "Less manual editing for data-based or batch video work",
      "A code-controlled process that is easier to version and maintain",
      "The ability to scale rendering based on infrastructure",
    ],
    process: [
      "Discover the video format and source data",
      "Design the reusable Remotion composition",
      "Build rendering, media processing, and output workflows",
      "Test, review, and hand over the automation",
    ],
    useCases: [
      "Product demo videos",
      "Social media campaigns",
      "Data-driven reports",
      "Animated maps and location videos",
      "Personalized video variations",
      "Large-scale scheduled publishing",
    ],
    targetAudience: [
      "Businesses",
      "Marketing teams",
      "Agencies",
      "Creators",
      "Content publishers",
    ],
    faqs: [
      {
        question: "Why should I use Claude + Remotion?",
        answer:
          "Claude can help interpret requirements, data, and existing components, while Remotion turns reusable React compositions into rendered videos. This combination is useful when the output follows a consistent structure and needs to be generated repeatedly.",
      },
      {
        question: "Why is Remotion useful for automated video generation?",
        answer:
          "Remotion allows video layouts and animations to be built as code. A composition can receive new text, images, data, audio, or props and produce a repeatable output instead of requiring a separate manual edit for every version.",
      },
      {
        question: "Which Remotion libraries can be used in a video workflow?",
        answer:
          "A workflow can use Remotion's core composition and rendering APIs, server-side rendering tools, Lambda or Node.js rendering options, animation packages, map support through MapLibre and Turf, and encoding controls. The exact library set depends on the video requirement.",
      },
      {
        question: "How does FFmpeg work with Remotion?",
        answer:
          "Remotion uses FFmpeg-backed encoding and media-processing capabilities for supported render and conversion operations. FFmpeg can also be used alongside Remotion for tasks such as extracting media, converting formats, preparing audio, stitching chunks, or processing source files.",
      },
      {
        question: "How much does a Claude + Remotion workflow cost?",
        answer:
          "A custom workflow may be developed for approximately ₹50,000–₹60,000 for a suitable project, but the final cost depends on integrations, template complexity, rendering infrastructure, hosting, publishing, and testing requirements. It is an indicative range, not a fixed quotation.",
      },
      {
        question: "Is Claude + Remotion affordable?",
        answer:
          "It can be cost-effective when repeated videos use the same template and remove a large amount of manual editing work. The Remotion rendering license, cloud infrastructure, storage, and project complexity should be considered when estimating the total cost.",
      },
      {
        question: "How many videos can be generated per day?",
        answer:
          "Hundreds of videos may be possible depending on duration, resolution, template complexity, available infrastructure, concurrency limits, and queue capacity. A small test render should be used to estimate real throughput instead of assuming a fixed daily limit.",
      },
      {
        question: "Can videos be published automatically?",
        answer:
          "Yes, a workflow can prepare a file and send it to a connected publishing service or queue. For production use, it is important to define credentials, approval points, platform rules, retries, and status tracking.",
      },
      {
        question: "Do I need CapCut or other video-editing software?",
        answer:
          "A Remotion workflow does not require a manual CapCut or traditional timeline-editing step when the complete video can be represented as code and structured data. CapCut or other tools may still be useful for some source footage, visual review, or specialized editing tasks.",
      },
      {
        question: "Can Claude + Remotion build a complete video automation workflow?",
        answer:
          "It can support a complete pipeline from structured inputs through composition, rendering, media processing, storage, validation, and publishing handoff. The implementation should include the integrations required for the specific project.",
      },
      {
        question: "How is Remotion rendering scaled?",
        answer:
          "Remotion supports server-side rendering through Node.js, Bun, Docker, cloud platforms, GitHub Actions, and AWS Lambda. Cloud rendering can process multiple jobs in parallel, but speed depends on concurrency limits, video length, and infrastructure.",
      },
      {
        question: "Can existing brand templates be reused?",
        answer:
          "Existing brand colors, typography, layouts, logo assets, video openings, and footers can be converted into reusable Remotion components when the source design can be reconstructed consistently.",
      },
    ],
    internalLinks: [
      { label: "AI Video Automation", href: "/services/ai-video-automation" },
      { label: "Automated Video Editing", href: "/services/ai-video-automation/automated-video-editing" },
      { label: "Claude + CapCut Automation", href: "/services/ai-video-automation/capcut-automation" },
    ],
    ctas: [
      { label: "Discuss a Claude + Remotion workflow", href: "/contact" },
      {
        label: "Email about custom video automation",
        href: "mailto:shivanshsingh4539@gmail.com",
      },
    ],
    metadataTitle: "Claude + Remotion Developer for Video Automation",
    metadataDescription:
      "Claude + Remotion developer for automated video generation, reusable compositions, FFmpeg processing, cloud rendering, and publishing workflows.",
    intro:
      "Claude + Remotion combines an AI-assisted development workflow with a React-based programmatic video framework. It is a practical option when videos follow reusable layouts and need to be generated repeatedly from text, images, data, or application inputs.",
    sections: [
      {
        heading: "Why use Claude with Remotion?",
        paragraphs: [
          "Claude can help translate a video brief, source data, or existing design into reusable components and rendering logic. Remotion then turns those components into consistent frames and final media files.",
          "The combination is useful for promotional videos, data reports, product explainers, maps, personalized messages, and social content that would otherwise require the same editing process to be repeated many times.",
        ],
      },
      {
        heading: "Remotion libraries and rendering capabilities",
        paragraphs: [
          "Remotion provides a composition framework built around React, Node.js server-side rendering APIs, input props, reusable components, cloud rendering options, and encoding controls.",
          "Remotion Lambda can distribute rendering across AWS infrastructure, while Node.js, Bun, Docker, GitHub Actions, and supported cloud platforms can provide alternative workflows. Map animations can use MapLibre GL JS and Turf.js for routes, geography, and camera movement.",
        ],
      },
      {
        heading: "FFmpeg and media processing",
        paragraphs: [
          "Remotion uses FFmpeg-backed encoding for supported codecs and media output settings. FFmpeg can also handle lower-level operations such as audio extraction, format conversion, stitching, or combining processed media.",
          "A well-designed workflow keeps Remotion responsible for composition and rendering, while FFmpeg handles supporting media operations where code-driven processing is the right tool.",
        ],
      },
      {
        heading: "Automated video generation and publishing",
        paragraphs: [
          "A data source or application can pass structured inputs to a Remotion composition, start a render, store the output, validate the result, and send it to a publishing or approval queue.",
          "The maximum number of videos that can be produced per day depends on render duration, resolution, template complexity, queue design, concurrency, and available infrastructure. A load test is needed to establish realistic production capacity.",
        ],
      },
      {
        heading: "Software independence and reusable components",
        paragraphs: [
          "Claude + Remotion can build video automation without requiring a manual timeline in traditional video-editing software for every output. Brand layouts, animations, typography, charts, maps, and media sequencing can be represented as reusable code.",
          "A workflow is still dependent on the source assets, infrastructure, data quality, licensing, and review process. It removes repetitive manual editing where those elements are clearly defined.",
        ],
      },
    ],
  },
];

export const getAIAutomationService = (slug: string) =>
  aiAutomationServices.find((service) => service.slug === slug);
