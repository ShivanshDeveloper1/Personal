export interface ProjectSection {
  heading: string;
  paragraph: string;
}

export interface ProjectSocialMediaItem {
  title: string;
  description: string;
  instagramUrl: string;
  thumbnail?: string;
}

export interface ProjectSocialMedia {
  heading: string;
  description: string;
  items: ProjectSocialMediaItem[];
}

export interface Project {
  title: string;
  slug: string;
  description: string;
  technologies: string[];
  githubLink: string;
  bgGradient: string;
  demoLink: string;
  image: string;
  images?: string[];
  sections?: ProjectSection[];
  details?: string[];
  categories?: string[];
  city?: string;
  flagship?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  focusKeywords?: string[];
  faqs?: { question: string; answer: string }[];
  socialMedia?: ProjectSocialMedia;
  seo?: {
    secondaryKeywords?: string[];
  };
}

export interface Blog {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  slug: string;
}
