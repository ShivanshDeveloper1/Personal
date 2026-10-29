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
    title: 'Static/Information',
    Price: 5000,
    description: 'Fast 1–4 page informational or landing website for small businesses, local shops, and startups.',
    deliverables: 'Mobile-responsive UI, WhatsApp/call button, contact form, basic on-page SEO.',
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
    description: 'Dynamic business website with admin panel to update services, blogs, galleries, and inquiries.',
    deliverables: 'Up to 5–8 pages, admin dashboard, dynamic content management, technical SEO setup.',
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
    description: 'Custom Next.js & MERN stack platform for established enterprises, coaching institutes, and B2B brands.',
    deliverables: 'Custom architecture, role-based dashboards, high-speed SSR, schema markup & CRM/API integration.',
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
    description: 'Personal brand & portfolio website for freelancers, doctors, architects, creators, and consultants.',
    deliverables: 'Case study showcase, resume download, social media integration, fast mobile experience.',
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
    title: 'Ecommerce',
    Price: 25000,
    description: 'Complete online store to sell physical or digital products with automated payment & order management.',
    deliverables: 'Product catalog, cart & checkout, Razorpay/UPI/Stripe gateway, admin order & inventory dashboard.',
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
    title: 'Wordpress',
    Price: 12000,
    description: 'CMS-based business or blog website with easy content editing and essential SEO plugins.',
    deliverables: 'Custom theme setup, responsive layout, speed optimization, contact forms & security setup.',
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
    description: '1-year domain name registration (.com, .in, or .org) with DNS & SSL configuration.',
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
    description: '1-year high-speed cloud/VPS hosting with free SSL certificate and automated backups.',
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
    title: 'Official Email Ids',
    Price: 4500,
    description: 'Professional business email setup (e.g., info@yourcompany.com) for brand credibility.',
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
    question: "How much does website development cost in India in 2026?",
    answer:
      "Website development costs in India typically range from ₹5,000 for a basic static informational site, ₹8,000–₹12,000 for a dynamic business or portfolio website, and ₹21,999–₹25,000+ for a custom e-commerce store or corporate Next.js web application with an admin dashboard and payment gateway.",
  },
  {
    question: "What is the cost of building an e-commerce website in India (online store banwane ka kharcha)?",
    answer:
      "A professional e-commerce website in India starts between ₹21,999 and ₹25,000. This includes product catalog management, shopping cart, Razorpay/UPI/card payment gateway integration, order notifications, invoice generation, mobile-responsive design, and an admin panel.",
  },
  {
    question: "Why hire a freelance web developer in India instead of a large agency?",
    answer:
      "Hiring an experienced freelance full-stack web developer like Shivansh Singh gives you direct communication with the engineer building your site, faster turnaround (7–14 days), modern Next.js & MERN stack architecture, and 40–60% lower development cost compared to traditional agencies with heavy overhead.",
  },
  {
    question: "Are domain name, cloud hosting, and SSL included in website packages?",
    answer:
      "You can either bundle domain registration (₹2,000/yr), cloud hosting (₹4,000/yr), and official business emails (₹4,500/yr) in the calculator above, or choose our all-inclusive Standard (₹7,999) and E-Commerce (₹21,999) packages on the Web Development Services page which include 1 year of free domain, hosting, and SSL.",
  },
  {
    question: "How much does a custom Next.js, React, or MERN stack web application cost?",
    answer:
      "Custom Next.js and MERN stack web applications—such as coaching institute ERP portals, real estate platforms, booking systems, or AI-integrated SaaS dashboards—start at ₹25,000 and scale based on database complexity, user roles, and third-party API integrations.",
  },
];
