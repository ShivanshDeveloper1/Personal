"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaArrowRight,
  FaCheckCircle,
  FaStar,
  FaRocket,
  FaShieldAlt,
  FaClock,
} from "react-icons/fa";
import { locations } from "@/data/locations";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import FeaturedProject from "./(location)/FeaturedProject";
import Pricing from "./(location)/Pricing";
import TechnologyUsed from "./(location)/TechnologyUsed";

// ─── helpers ────────────────────────────────────────────────────────────────
const scrollToForm = () => {
  document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
};

// ─── FADE-UP WRAPPER ────────────────────────────────────────────────────────
const FadeUp = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

// ═══════════════════════════════════════════════════════════════════════════
// 1. HERO
// ═══════════════════════════════════════════════════════════════════════════
const LocationUI = ({ data = {} }: { data?: any }) => {
  const router = useRouter();

  // Dynamic values with static fallbacks (Defaults to "India")
  const city = data.city || "India";
  const description =
    data.description ||
    "Hire a freelance web developer in India for fast, SEO-friendly business websites, custom e-commerce stores, and full-stack Next.js & React web applications tailored to grow your business.";
  const primaryKeyword = data.seo?.primaryKeyword || "Freelance Web Developer in India";

  return (
    <div className="">
      <div className="min-h-screen flex flex-col font-inter justify-center bg-white dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 transition-colors py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-12 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12">
          
          {/* Left Column: Copy & CTAs */}
          <div className="md:w-1/2 flex flex-col space-y-6">
            
            {/* Main Headline */}
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight font-jakarta leading-[1.15]">
              Web Developer in{" "}
              <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                {city}
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg text-slate-600 font-inter dark:text-slate-400 max-w-lg leading-relaxed">
              {description}
            </p>

            {/* Primary CTA + Social Proof Block */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 pt-2">
              <button
                onClick={() => router.push('/contact')}
                className="group relative px-6 py-4 bg-indigo-600 text-white rounded-xl font-bold transition-all hover:bg-indigo-500 active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 overflow-hidden shrink-0"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                Contact Me <ArrowRight className="w-5 h-5" />
              </button>

              {/* Social Proof Stack */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3 overflow-hidden">
                  <Image
                    width={40}
                    height={40}
                    src="/Suite.png"
                    alt="Business Website Client"
                    className="inline-block h-10 w-10 rounded-full ring-2 ring-white dark:ring-slate-900 object-cover"
                  />
                  <Image
                    width={40}
                    height={40}
                    src="https://plus.unsplash.com/premium_photo-1691030254390-aa56b22e6a45?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Startup Web Development Client"
                    className="inline-block h-10 w-10 rounded-full ring-2 ring-white dark:ring-slate-900 object-cover"
                  />
                  <Image
                    width={40}
                    height={40}
                    src="https://plus.unsplash.com/premium_photo-1691030255048-0880e06d3b81?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="E-Commerce Development Client"
                    className="inline-block h-10 w-10 rounded-full ring-2 ring-white dark:ring-slate-900 object-cover"
                  />
                </div>
                <div>
                  <p className="font-bold text-xs sm:text-sm leading-tight">
                    Trusted by brands across {city}
                  </p>
                  <div className="flex items-center gap-1 text-amber-400 mt-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="text-slate-500 dark:text-slate-400 text-xs ml-1 font-semibold">
                      5.0
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="flex gap-8 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 text-center">
                  {data.stats?.completedProjects || 50}+
                </p>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                  Projects Delivered
                </p>
              </div>
              <div className="border-l border-slate-200 dark:border-slate-800 pl-8">
                <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 text-center">
                  {data.stats?.yearsExperience || 3}+
                </p>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                  Years Experience
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual */}
          <div className="md:w-1/2 flex justify-center relative">
            <div className="relative group w-full max-w-md">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-65 transition duration-500"></div>
              <Image
                height={450}
                width={450}
                src={data.images?.[0] || '/Personal_Image.jpeg'}
                alt={`${primaryKeyword} - Shivansh Singh`}
                className="relative object-cover object-top rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full h-[400px]"
                priority
              />
            </div>
          </div>

        </div>
      </div>

      <FeaturedProject />
  
      <Pricing />
     
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════
// 2. WHY US — 3 TRUST PILLARS
// ═══════════════════════════════════════════════════════════════════════════
function TrustBar() {
  const pillars = [
    { icon: <FaRocket className="text-blue-400" size={22} />, title: "Speed Guaranteed", body: "Sites load in under 2 seconds. Google rewards speed — and so do customers." },
    { icon: <FaShieldAlt className="text-green-400" size={22} />, title: "Local SEO Baked In", body: "Rank for 'near me' searches in your city from day one. No black-hat tricks." },
    { icon: <FaClock className="text-amber-400" size={22} />, title: "10-Day Delivery", body: "Live draft in 48 hours, full site in 10 days. No endless back-and-forths." },
  ];
  return (
    <section className="bg-white dark:bg-[#0d1527] border-y border-gray-100 dark:border-white/5 py-14 px-5">
      <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8">
        {pillars.map((p, i) => (
          <FadeUp key={i} delay={i * 0.1}>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                {p.icon}
                <h3 className="font-bold text-gray-900 dark:text-white">{p.title}</h3>
              </div>
              <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">{p.body}</p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 3. SERVICES — TIGHT & SCANNABLE
// ═══════════════════════════════════════════════════════════════════════════
function Services() {
  const services = [
    {
      tag: "Most Popular",
      title: "Business Website",
      price: "₹11,999",
      time: "10 Days",
      items: ["Up to 8 pages", "Mobile-first design", "Basic On-page SEO", "1-year free support", "Free domain (.in)"],
      cta: "Order Now",
      highlight: true,
    },
    {
      tag: "Online Store",
      title: "E-Commerce Store",
      price: "₹24,999",
      time: "14 Days",
      items: ["Unlimited products", "UPI / Card payment", "Admin dashboard", "Order management", "Premium SEO"],
      cta: "Start Selling",
      highlight: false,
    },
    {
      tag: "Get Found",
      title: "Local SEO Package",
      price: "₹5,999/mo",
      time: "Monthly",
      items: ["Google My Business", "City keyword targeting", "Competitor analysis", "Monthly rank report", "Review management"],
      cta: "Rank My Business",
      highlight: false,
    },
  ];

  return (
    <section className="py-20 px-5 bg-gray-50 dark:bg-[#080d1a]">
      <FadeUp className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">
          Pick Your Growth Plan
        </h2>
        <p className="mt-3 text-gray-500 dark:text-slate-400">
          Transparent pricing. No hidden charges. EMI available.
        </p>
      </FadeUp>

      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {services.map((s, i) => (
          <FadeUp key={i} delay={i * 0.1}>
            <div
              className={`relative h-full flex flex-col rounded-2xl p-7 border transition-shadow ${
                s.highlight
                  ? "border-blue-500 bg-blue-600 text-white shadow-2xl shadow-blue-500/20 ring-2 ring-blue-400"
                  : "border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-gray-900 dark:text-white hover:shadow-lg"
              }`}
            >
              {s.highlight && (
                <span className="absolute -top-3 left-6 bg-amber-400 text-gray-900 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                  ⭐ Best Value
                </span>
              )}
              <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${s.highlight ? "text-blue-200" : "text-blue-500 dark:text-blue-400"}`}>
                {s.tag}
              </p>
              <h3 className="text-xl font-black mb-1">{s.title}</h3>
              <div className="flex items-baseline gap-1 mb-5">
                <span className="text-3xl font-black">{s.price}</span>
                <span className={`text-sm ${s.highlight ? "text-blue-200" : "text-gray-400"}`}>
                  · {s.time}
                </span>
              </div>
              <ul className="space-y-2.5 flex-grow mb-7">
                {s.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <FaCheckCircle className={s.highlight ? "text-green-300" : "text-green-500"} />
                    {item}
                  </li>
                ))}
              </ul>
              <button
                onClick={scrollToForm}
                className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.02] ${
                  s.highlight
                    ? "bg-white text-blue-700 hover:bg-blue-50"
                    : "bg-gray-900 dark:bg-white text-white dark:text-gray-900"
                }`}
              >
                {s.cta} →
              </button>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 4. INDIAN REVIEWS
// ═══════════════════════════════════════════════════════════════════════════
const REVIEWS = [
  {
    name: "Rajesh Sharma",
    city: "Saharanpur, UP",
    role: "Owner, Sharma Hardware",
    text: "Shivansh ne 8 din mein website bana di. Pehle mahine mein hi 3 naye customers Google se aaye. Bahut professional kaam kiya bhai.",
    rating: 5,
    initial: "R",
  },
  {
    name: "Dr. Priya Nair",
    city: "Dehradun, Uttarakhand",
    role: "Dental Clinic Owner",
    text: "My clinic's appointments doubled after the new website and Google My Business setup. Very prompt communication and clean design.",
    rating: 5,
    initial: "P",
  },
  {
    name: "Mohammed Farrukh",
    city: "Muzaffarnagar, UP",
    role: "Director, Farrukh Exports",
    text: "Humara export business ka website bilkul international level ka bana. Clients ne notice kiya. Return on investment bahut acha hai.",
    rating: 5,
    initial: "M",
  },
  {
    name: "Sunita Agarwal",
    city: "Meerut, UP",
    role: "Principal, Bright Star School",
    text: "School ki website aur online admission form — sab kuch seamless. Parents ka trust zyada hua. WhatsApp pe directly baat karke sab sort ho gaya.",
    rating: 5,
    initial: "S",
  },
  {
    name: "Harpreet Singh",
    city: "Ambala, Haryana",
    role: "MD, Singh Auto Showroom",
    text: "Showroom ki leads 40% badh gayi hain. Site fast hai, Google pe dikhti hai, aur mobile pe acha lagti hai. Highly recommended!",
    rating: 5,
    initial: "H",
  },
  {
    name: "Kavita Joshi",
    city: "Rishikesh, Uttarakhand",
    role: "Owner, Ananda Yoga Retreat",
    text: "International tourists now find us on Google. The website looks serene and loads fast even on slow networks. Best investment for my retreat.",
    rating: 5,
    initial: "K",
  },
];

function Reviews() {
  return (
    <section className="py-20 px-5 bg-white dark:bg-[#0a0f1e]">
      <FadeUp className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">
          Real Clients. Real Results.
        </h2>
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className="text-amber-400" size={18} />
          ))}
          <span className="ml-2 text-sm text-gray-500 dark:text-slate-400 font-medium">
            4.9/5 from 120+ reviews
          </span>
        </div>
      </FadeUp>

      <div className="mx-auto max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {REVIEWS.map((r, i) => (
          <FadeUp key={i} delay={(i % 3) * 0.1}>
            <div className="h-full flex flex-col gap-4 rounded-2xl border border-gray-100 dark:border-white/8 bg-gray-50 dark:bg-white/4 p-6 hover:shadow-md transition-shadow">
              <div className="flex gap-1">
                {[...Array(r.rating)].map((_, j) => (
                  <FaStar key={j} className="text-amber-400" size={14} />
                ))}
              </div>
              <p className="text-gray-700 dark:text-slate-300 text-sm leading-relaxed flex-grow">
                "{r.text}"
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-gray-200 dark:border-white/8">
                <div className="w-9 h-9 rounded-full bg-blue-600 text-white font-black text-sm flex items-center justify-center flex-shrink-0">
                  {r.initial}
                </div>
                <div>
                  <p className="font-bold text-sm text-gray-900 dark:text-white">{r.name}</p>
                  <p className="text-xs text-gray-500 dark:text-slate-400">{r.role} · {r.city}</p>
                </div>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 5. LOCATION SEO CARDS
// ═══════════════════════════════════════════════════════════════════════════
function LocationServices() {
  if (!locations?.length) return null;
  return (
    <section className="py-20 px-5 bg-gray-50 dark:bg-[#080d1a]">
      <FadeUp className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">
          We Serve Businesses Across India
        </h2>
        <p className="mt-3 text-gray-500 dark:text-slate-400 max-w-xl mx-auto">
          Local expertise, national reach. Click your city to see tailored services.
        </p>
      </FadeUp>
      <div className="mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {locations.map((loc, i) => (
          <FadeUp key={i} delay={(i % 3) * 0.08}>
            <Link href={`/locations/${loc.slug}`} className="group block h-full">
              <div className="h-full flex flex-col rounded-2xl overflow-hidden border border-gray-200 dark:border-white/8 bg-white dark:bg-white/4 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                <div className="h-44 relative overflow-hidden bg-gray-200 dark:bg-gray-700">
                  <img
                    src={loc.images?.[0]}
                    alt={`Web developer in ${loc.city} - website development services`}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    onError={(e: any) => {
                      e.target.src =
                        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                  <h3 className="absolute bottom-3 left-4 text-white font-black text-lg flex items-center gap-1.5">
                    <FaMapMarkerAlt className="text-blue-400" size={14} />
                    {loc.city}
                  </h3>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <p className="text-[11px] font-bold text-blue-500 dark:text-blue-400 uppercase tracking-widest mb-1">
                    {loc.state}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-slate-400 flex-grow leading-relaxed">
                    {loc.description}
                  </p>
                  <span className="mt-4 flex items-center text-sm font-bold text-blue-600 dark:text-blue-400 group-hover:gap-2 transition-all">
                    View Services <FaArrowRight className="ml-1.5 group-hover:translate-x-1 transition-transform" size={12} />
                  </span>
                </div>
              </div>
            </Link>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXPORT
// ═══════════════════════════════════════════════════════════════════════════
export default function ServicesUI() {
  return (
    <div className="min-h-screen font-sans bg-white dark:bg-[#0a0f1e] text-gray-900 dark:text-white transition-colors pb-16 md:pb-0">
      <LocationUI />
      <Reviews />
      <LocationServices />
      <TechnologyUsed />
    </div>
  );
}
