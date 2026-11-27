export type AiVideoItem = {
  id: string;
  title: string;
  description: string;
  type: "AI-generated" | "AI-edited";
  instagramUrl?: string;
  reelId?: string;
};

export const aiVideos: AiVideoItem[] = [
  {
    id: "generative-concept",
    title: "AI Video Created Using Only Photos",
    description: "An AI-generated video created entirely from photographs.",
    type: "AI-generated",
    instagramUrl: "https://www.instagram.com/p/DfPM8ylCLtA",
  },
  {
    id: "edited-campaign-cut",
    title: "Orthopedic Hospital Advertisement",
    description: "An AI-assisted promotional video for a hospital's orthopedic department.",
    type: "AI-edited",
    instagramUrl: "https://www.instagram.com/p/Df2KOkKzNeQ/",
  },
  {
    id: "product-visual",
    title: "My Personal Reel About Website Development",
    description: "An educational reel explaining website development.",
    type: "AI-generated",
    instagramUrl: "https://www.instagram.com/p/DesojK_hqNu",
  },
  {
    id: "short-form-motion",
    title: "Saharanpur Website Launch",
    description: "An AI-assisted promotional video announcing a new website launch.",
    type: "AI-edited",
    instagramUrl: "https://www.instagram.com/p/DgFfeXHBLD8/"  ,
  },
];