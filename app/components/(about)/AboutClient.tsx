"use client";

import Link from "next/link";
import {
  FaCode,
  FaLaptopCode,
  FaRocket,
  FaBriefcase,
  FaProjectDiagram,
  FaUserCheck,
  FaGraduationCap,
  FaInstagram,
} from "react-icons/fa";

import {
  HeroDiv,
  InstaButton,
  StaggerGrid,
  StaggerCard,
  SectionFadeInUp,
  SectionFadeIn,
  HeadingFadeInUp,
  HoverCard,
  HoverCardSmall,
  RotateIconDiv,
} from "@/app/components/(about)/AboutAnimations";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";
import FounderSection from "./SecondHomepage";

// --- NEW COMPONENT: AboutSection ---
function AboutSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    // Adjusted offset so it finishes animating before scrolling out of view
    offset: ["start 85%", "end 50%"], 
  });

  const railHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const text = `I’m a passionate Freelance Full-Stack Web Developer specializing in Next.js, React, and the MERN stack—turning business ideas into modern, ultra-fast, and search-optimized web applications that generate real leads and sales.`;

  const words = text.trim().split(/\s+/);

  return (
    <div ref={ref} className="relative max-w-5xl mx-auto px-6 md:pl-12">
      {/* Scroll-progress rail */}
      <div className="absolute left-0 top-2 bottom-2 w-1 bg-gray-100 dark:bg-gray-800 hidden md:block rounded-full overflow-hidden">
        <motion.div
          style={{ height: railHeight }}
          className="w-full bg-gradient-to-b from-blue-600 via-purple-600 to-indigo-600"
        />
      </div>

      <h2 className="text-sm font-bold uppercase tracking-widest text-green-500 mb-6 md:pl-8 flex items-center gap-2">
        <span className="w-2 h-2 bg-green-500 rounded-full md:hidden"></span>
        About Me — Next.js &amp; MERN Stack Specialist
      </h2>

      {/* Changed to flex-wrap for perfect spacing, adjusted line-height (leading-[1.2]) */}
      <p className="flex flex-wrap gap-x-2 md:gap-x-3 gap-y-1 text-2xl md:text-4xl font-semibold leading-[1.3] md:leading-[1.2] tracking-tight text-gray-900 dark:text-white md:pl-8">
        {words.map((word, i) => (
          <Word key={i} word={word} index={i} total={words.length} progress={scrollYProgress} />
        ))}
      </p>
    </div>
  );
}

function Word({ word, progress, index, total }) {
  const start = index / total;
  const end = start + 1.4 / total;

  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  const blurAmount = useTransform(progress, [start, end], [4, 0]);
  const y = useTransform(progress, [start, end], [12, 0]); // Increased Y distance slightly for more impact
  const filter = useTransform(blurAmount, (v) => `blur(${v}px)`);

  return (
    <motion.span
      style={{ opacity, filter, y }}
      className="will-change-[filter,opacity,transform] transition-opacity duration-75"
    >
      {word}
    </motion.span>
  );
}
// -----------------------------------

export default function AboutClient() {
  return (
    <>
      <FounderSection />

      <div className="container max-w-7xl mx-auto py-12 px-4 overflow-hidden">
        {/* 1. HERO SECTION */}
        <HeroDiv className="text-center pt-10">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent leading-tight">
            Shivansh Singh | Freelance Full-Stack, Next.js &amp; MERN Developer
          </h1>
          <p className="text-xl text-gray-500 font-medium max-w-3xl mx-auto">
            Experienced Freelance Web Developer in India building high-performance Next.js websites, custom MERN stack applications, e-commerce stores, and technical SEO architectures for growing brands across India, Saharanpur, Haridwar &amp; Dehradun.
          </p>

          {/* INSTAGRAM BUTTON */}
          <InstaButton
            href="https://www.instagram.com/shivanshdeveloper"
            className="mt-8 inline-flex items-center gap-3 px-6 py-3 md:px-8 md:py-3.5 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white text-sm md:text-base font-bold rounded-full shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 transition-all duration-300"
          >
            <FaInstagram className="text-2xl md:text-3xl" />
            <span>Follow @shivanshdeveloper on Instagram</span>
          </InstaButton>
        </HeroDiv>

        {/* 2. ABOUT ME SECTION (Spacing vastly improved here) */}
        <div className="my-24 md:my-32">
          <AboutSection />
        </div>

        {/* 3. STATS BAR */}
        <StaggerGrid className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-24">
          <StaggerCard className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl text-center border border-blue-100 dark:border-blue-800">
            <FaBriefcase className="text-3xl text-blue-600 mx-auto mb-2" />
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">3+ Years</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Full-Stack Experience</p>
          </StaggerCard>

          <StaggerCard className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-2xl text-center border border-purple-100 dark:border-purple-800">
            <FaProjectDiagram className="text-3xl text-purple-600 mx-auto mb-2" />
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">80+ Portals</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Projects Completed</p>
          </StaggerCard>

          <StaggerCard className="hidden md:block bg-green-50 dark:bg-green-900/20 p-6 rounded-2xl text-center border border-green-100 dark:border-green-800">
            <FaUserCheck className="text-3xl text-green-600 mx-auto mb-2" />
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">100%</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Client Retention</p>
          </StaggerCard>
        </StaggerGrid>

        {/* 4. BIO SECTION */}
        <SectionFadeInUp className="mb-24">
          <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 max-w-5xl mx-auto text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>
            <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 leading-relaxed font-light">
              I engineer responsive, high-converting{" "}
              <Link href="/service/web-development" className="font-bold text-blue-600 hover:underline">
                Next.js and MERN stack web applications
              </Link>{" "}
              built specifically to{" "}
              <strong className="font-bold text-blue-600">generate organic leads, </strong> elevate digital storefronts, and achieve{" "}
              <strong className="font-bold text-green-600">measurable business growth.</strong>
              <br />
              <br />
              From architecting full-stack student management portals for premier coaching institutes like{" "}
              <strong className="text-gray-900 dark:text-white font-bold bg-yellow-100 dark:bg-yellow-900/30 px-2 rounded-md mx-1">
                ABC Institute &amp; Rapti Institute
              </strong>
              , to building Razorpay-powered e-commerce stores and real estate platforms in my{" "}
              <Link href="/projects" className="font-bold text-purple-600 dark:text-purple-400 hover:underline">
                production project portfolio
              </Link>
              , I focus on sub-second page speeds, clean code, and search visibility. You can also explore my{" "}
              <Link href="/pricing" className="font-bold text-blue-600 hover:underline">
                website development cost calculator
              </Link>
              , view my{" "}
              <Link href="/download" className="font-bold text-blue-600 hover:underline">
                developer resume
              </Link>
              , or{" "}
              <Link href="/contact" className="font-bold text-green-600 hover:underline">
                contact me directly
              </Link>{" "}
              to discuss your project.
            </p>
          </div>
        </SectionFadeInUp>

        {/* 5. EXPERTISE CARDS */}
        <SectionFadeIn className="mb-24" delay={0.2}>
          <HeadingFadeInUp className="text-3xl font-bold text-center mb-10">
            Full-Stack Web Development &amp; Technical Expertise
          </HeadingFadeInUp>

          <StaggerGrid className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <HoverCard className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border-t-4 border-blue-500">
              <div className="bg-blue-100 dark:bg-blue-900/30 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <FaCode className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Next.js &amp; Frontend Architecture</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4 text-sm">
                Building server-rendered (SSR/SSG) React and Next.js interfaces with semantic HTML, Core Web Vitals optimization, and mobile-first responsive layouts.
              </p>
              <ul className="text-gray-700 dark:text-gray-300 space-y-2 font-medium text-sm">
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Next.js 15 App Router &amp; React 19</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> TypeScript &amp; Tailwind CSS Design</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Framer Motion Interactive UI</li>
              </ul>
            </HoverCard>

            <HoverCard className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border-t-4 border-green-500">
              <div className="bg-green-100 dark:bg-green-900/30 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <FaLaptopCode className="h-7 w-7 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-3">MERN Stack Backend &amp; APIs</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4 text-sm">
                Developing secure custom Node.js and MongoDB backend systems for student ERP dashboards, e-commerce catalogs, real-time chat, and browser automation.
              </p>
              <ul className="text-gray-700 dark:text-gray-300 space-y-2 font-medium text-sm">
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-green-500 rounded-full"></span> Node.js, Express &amp; REST / GraphQL APIs</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-green-500 rounded-full"></span> MongoDB &amp; PostgreSQL Databases</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-green-500 rounded-full"></span> Socket.io Real-Time &amp; JWT Security</li>
              </ul>
            </HoverCard>

            <HoverCard className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border-t-4 border-purple-500">
              <div className="bg-purple-100 dark:bg-purple-900/30 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <FaRocket className="h-7 w-7 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Technical SEO, E-Commerce &amp; AI</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4 text-sm">
                Integrating structured data (JSON-LD), programmatic local SEO, Razorpay/Stripe checkouts, and Gemini AI chatbots to turn search traffic into customers.
              </p>
              <ul className="text-gray-700 dark:text-gray-300 space-y-2 font-medium text-sm">
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-purple-500 rounded-full"></span> Technical, National &amp; Local SEO</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-purple-500 rounded-full"></span> Razorpay &amp; Stripe Payment Gateways</li>
                <li className="flex items-center gap-2"><span className="w-2 h-2 bg-purple-500 rounded-full"></span> AI Chatbots &amp; Puppeteer Automation</li>
              </ul>
            </HoverCard>
          </StaggerGrid>
        </SectionFadeIn>

        {/* 6. EXPERIENCE */}
        <SectionFadeIn className="mb-24" delay={0.4}>
          <HeadingFadeInUp className="text-3xl font-bold text-center mb-10">
            Professional Portfolio &amp; Milestones
          </HeadingFadeInUp>

          <StaggerGrid className="max-w-4xl mx-auto space-y-8">
            <HoverCardSmall className="relative bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg overflow-hidden group">
              <div className="absolute left-0 top-0 h-full w-2 bg-blue-600 group-hover:w-3 transition-all"></div>
              <div className="flex flex-col md:flex-row justify-between mb-4 items-start md:items-center">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Lead Website Developer &amp; Infrastructure Consultant</h3>
                  <p className="text-blue-600 font-bold text-lg">ABC &amp; Rapti Institute (Saharanpur Regional Hub)</p>
                </div>
                <span className="bg-blue-50 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold mt-2 md:mt-0">2025 - Present</span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4 italic">
                &quot;Supervised the complete custom software overhaul for Saharanpur&apos;s leading educational institutions, improving student discovery across search engines.&quot;
              </p>
              <ul className="grid md:grid-cols-2 gap-3 text-sm text-gray-600 dark:text-gray-400">
                <li className="flex items-start gap-2">✅ Captured 1000+ Verified Inquiries</li>
                <li className="flex items-start gap-2">✅ Automated Secure Student Database Logs</li>
                <li className="flex items-start gap-2">✅ Optimized Mobile UX Frameworks</li>
                <li className="flex items-start gap-2">✅ Enhanced Performance Scores to 95+</li>
              </ul>
            </HoverCardSmall>

            <HoverCardSmall className="relative bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg overflow-hidden group">
              <div className="absolute left-0 top-0 h-full w-2 bg-green-500 group-hover:w-3 transition-all"></div>
              <div className="flex flex-col md:flex-row justify-between mb-4 items-start md:items-center">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Freelance Full Stack Developer &amp; SEO Consultant</h3>
                  <p className="text-green-600 font-bold text-lg">WebContractor — Remote &amp; Regional Client Projects (Pan-India &amp; UK)</p>
                </div>
                <span className="bg-green-50 text-green-700 px-4 py-1 rounded-full text-sm font-semibold mt-2 md:mt-0">2022 - Present</span>
              </div>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm">
                <li>• Designed and deployed <strong>custom e-commerce platforms, real estate portals, and business websites</strong> using Next.js, React, and the MERN stack.</li>
                <li>• Integrated secure payment gateways including Razorpay and Stripe alongside custom admin dashboards for order and inventory management.</li>
                <li>• Shared real-world web development builds, coding insights, and client case studies regularly on <a href="https://www.instagram.com/shivanshdeveloper" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">Instagram (@shivanshdeveloper)</a> and <a href="https://github.com/ShivanshDeveloper1" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">GitHub</a>.</li>
              </ul>
            </HoverCardSmall>
          </StaggerGrid>
        </SectionFadeIn>

        {/* 7. EDUCATION */}
        <SectionFadeIn delay={0.6} className="pb-12">
          <div className="max-w-2xl mx-auto text-center">
            <RotateIconDiv className="inline-block p-4 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
              <FaGraduationCap className="text-4xl text-gray-700 dark:text-gray-300" />
            </RotateIconDiv>
            <h2 className="text-2xl font-bold mb-2">Full-Stack Software &amp; Web Developer</h2>
            <p className="text-blue-600 font-medium text-lg">J.V. Jain College, Saharanpur • Class of 2024</p>
            <p className="text-gray-500 text-sm mt-2">Specialized in Next.js, MERN Stack Web Application Frameworks &amp; Information Technology</p>
          </div>
        </SectionFadeIn>
      </div>
    </>
  );
}
