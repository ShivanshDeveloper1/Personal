import { 
  FileCode, 
  Globe, 
  Building2, 
  UserCheck, 
  ShoppingCart, 
  Layout, 
  Server, 
  Mail, 
  LucideIcon 
} from "lucide-react";

export type CostItem = {
  title: string;
  Price: number;
  description?: string;
  deliverables?: string;
  icon: LucideIcon;
  color: {
    bg: string;
    border: string;
    text: string;
    darkBg: string;
    darkBorder: string;
    darkText: string;
  };
};

export const Cost: CostItem[] = [
  {
    title: 'Static / Informational Website',
    Price: 5000,
    description: 'A 1–4 page website to explain your services, share business information, and help customers contact you.',
    deliverables: 'Responsive design, WhatsApp and click-to-call links, a contact form, and basic on-page SEO.',
    icon: FileCode,
    color: {
      bg: 'bg-blue-50/60',
      border: 'border-blue-200',
      text: 'text-blue-600',
      darkBg: 'dark:bg-blue-950/30',
      darkBorder: 'dark:border-blue-800/60',
      darkText: 'dark:text-blue-400'
    }
  },
  {
    title: 'Dynamic Website',
    Price: 8000,
    description: 'A business website with an admin panel for updating service pages, blog posts, galleries, and inquiries.',
    deliverables: 'Up to 5–8 pages, an admin dashboard, content management, and technical SEO setup.',
    icon: Globe,
    color: {
      bg: 'bg-indigo-50/60',
      border: 'border-indigo-200',
      text: 'text-indigo-600',
      darkBg: 'dark:bg-indigo-950/30',
      darkBorder: 'dark:border-indigo-800/60',
      darkText: 'dark:text-indigo-400'
    }
  },
  {
    title: 'Corporate Website',
    Price: 25000,
    description: 'A custom Next.js or MERN platform for established businesses, coaching institutes, and B2B teams.',
    deliverables: 'Custom architecture, role-based dashboards, server-side rendering (SSR), schema markup, and scoped CRM/API integrations.',
    icon: Building2,
    color: {
      bg: 'bg-purple-50/60',
      border: 'border-purple-200',
      text: 'text-purple-600',
      darkBg: 'dark:bg-purple-950/30',
      darkBorder: 'dark:border-purple-800/60',
      darkText: 'dark:text-purple-400'
    }
  },
  {
    title: 'Portfolio Website',
    Price: 8000,
    description: 'A personal website to present your work, experience, and services to prospective clients or employers.',
    deliverables: 'Case study showcase, resume download, social media links, and a responsive mobile experience.',
    icon: UserCheck,
    color: {
      bg: 'bg-emerald-50/60',
      border: 'border-emerald-200',
      text: 'text-emerald-600',
      darkBg: 'dark:bg-emerald-950/30',
      darkBorder: 'dark:border-emerald-800/60',
      darkText: 'dark:text-emerald-400'
    }
  },
  {
    title: 'E-commerce Website',
    Price: 25000,
    description: 'An online store for physical or digital products, with checkout and tools to manage orders.',
    deliverables: 'Product catalog, cart and checkout, Razorpay/UPI/Stripe payment options, and an admin order and inventory dashboard.',
    icon: ShoppingCart,
    color: {
      bg: 'bg-amber-50/60',
      border: 'border-amber-200',
      text: 'text-amber-600',
      darkBg: 'dark:bg-amber-950/30',
      darkBorder: 'dark:border-amber-800/60',
      darkText: 'dark:text-amber-400'
    }
  },
  {
    title: 'WordPress Website',
    Price: 12000,
    description: 'A WordPress business or blog website with a content management system for publishing and editing pages.',
    deliverables: 'Theme setup, responsive layout, performance optimization, contact forms, and security setup.',
    icon: Layout,
    color: {
      bg: 'bg-cyan-50/60',
      border: 'border-cyan-200',
      text: 'text-cyan-600',
      darkBg: 'dark:bg-cyan-950/30',
      darkBorder: 'dark:border-cyan-800/60',
      darkText: 'dark:text-cyan-400'
    }
  }
];

export const OtherService: CostItem[] = [
  {
    title: 'Domain',
    Price: 2000,
    description: 'One-year domain registration for supported extensions such as .com, .in, or .org, with DNS and SSL configuration.',
    icon: Globe,
    color: {
      bg: 'bg-sky-50/60',
      border: 'border-sky-200',
      text: 'text-sky-600',
      darkBg: 'dark:bg-sky-950/30',
      darkBorder: 'dark:border-sky-800/60',
      darkText: 'dark:text-sky-400'
    }
  },
  {
    title: 'Hosting',
    Price: 4000,
    description: 'One-year cloud/VPS hosting with SSL and automated backups. Confirm resource limits and renewal pricing for your project.',
    icon: Server,
    color: {
      bg: 'bg-violet-50/60',
      border: 'border-violet-200',
      text: 'text-violet-600',
      darkBg: 'dark:bg-violet-950/30',
      darkBorder: 'dark:border-violet-800/60',
      darkText: 'dark:text-violet-400'
    }
  },
  {
    title: 'Business Email',
    Price: 4500,
    description: 'Setup for professional email addresses using your domain, such as info@yourcompany.com.',
    icon: Mail,
    color: {
      bg: 'bg-rose-50/60',
      border: 'border-rose-200',
      text: 'text-rose-600',
      darkBg: 'dark:bg-rose-950/30',
      darkBorder: 'dark:border-rose-800/60',
      darkText: 'dark:text-rose-400'
    }
  }
];

export const websiteCostFaqs = [
  {
    question: "How much does website development cost in India in 2027?",
    answer:
      "The 2027 prices listed in this calculator are ₹5,000 for a static or informational website, ₹8,000 for a dynamic website, ₹8,000 for a portfolio website, ₹12,000 for a WordPress website, and ₹25,000 each for a corporate website or e-commerce store. Your estimate may change with the page count, custom features, and integrations you need.",
  },
  {
    question: "How much does website development cost in Saharanpur in 2027?",
    answer:
      "For businesses in Saharanpur, this calculator lists website packages from ₹5,000 for a static or informational website to ₹25,000 for a corporate website or e-commerce store. The listed prices for dynamic, portfolio, and WordPress websites are ₹8,000, ₹8,000, and ₹12,000 respectively. Share your requirements to confirm the right scope and estimate.",
  },
  {
    question: "What is the cost of an e-commerce website in India in 2027 (online store banwane ka kharcha)?",
    answer:
      "The e-commerce website package listed here is ₹25,000. It includes a product catalog, cart and checkout, Razorpay/UPI/Stripe payment options, and an admin dashboard for orders and inventory. The final scope depends on your product setup and any additional features or integrations.",
  },
  {
    question: "Why hire a freelance web developer in India instead of a large agency?",
    answer:
      "Working directly with Shivansh Singh lets you discuss requirements, scope, and implementation with the developer building your website. Compare proposals by deliverables, ongoing costs, and support—not only the starting price. Share your project brief to get an estimate based on the work required.",
  },
  {
    question: "Are domain registration, hosting, and business email included in website packages?",
    answer:
      "The calculator lists domain registration at ₹2,000 per year, hosting at ₹4,000 per year, and business email setup at ₹4,500. Package inclusions can differ, so check the Web Development Services page for the current details and confirm how long each service is included and what renewal charges apply.",
  },
  {
    question: "How much does a custom Next.js, React, or MERN web application cost in India in 2027?",
    answer:
      "The corporate website package using a custom Next.js or MERN stack is listed at ₹25,000. A custom application’s final quote depends on its database requirements, user roles, and third-party integrations; share the required features to confirm the project scope.",
  },
];
