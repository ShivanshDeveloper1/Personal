import Link from "next/link";
import Image from "next/image";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-surface via-base to-secondary/40">
      <div className="container max-w-7xl mx-auto px-4 pt-16 md:pt-20">
        <div className="max-w-3xl mx-auto text-center">
          {/* Profile Image */}
          <div className="flex justify-center items-center mb-6">
            <Image
              src="/profil.avif"
              alt="Shivansh Singh - Website Developer in Saharanpur"
              width={128}
              height={128}
              priority
              sizes="128px"
              className="rounded-full w-32 h-32 object-top object-cover ring-4 ring-primary/30 shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* H1: Primary Search Target / SEO Keyword (inherits global Space Grotesk clamp scale) */}
          <h1 className="text-text mb-4">
            Freelance Web Developer
          </h1>

          {/* H2: Secondary Heading / Introduction */}
          <h2 className="text-xl md:text-2xl font-semibold text-text/90 mb-3">
            Hi, I&apos;m <span className="text-primary">Shivansh Singh</span>
          </h2>

          {/* Paragraph / Value Proposition (inherits global Inter responsive scale & 1.7 line-height) */}
          <p className="text-muted mb-8 max-w-2xl mx-auto">
            I build modern websites and manage Google Ads &amp; Meta Ads to help businesses grow online.
          </p>

          {/* Social Icons */}
          <div className="flex justify-center space-x-6 mb-10">
            <a
              href="https://github.com/ShivanshDeveloper1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-2xl text-muted hover:text-primary hover:scale-110 transition-all duration-200"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.instagram.com/shivanshdeveloper"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram profile"
              className="text-2xl text-muted hover:text-primary hover:scale-110 transition-all duration-200"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.linkedin.com/in/shivansh-singh-bb1b0b328/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-2xl text-muted hover:text-primary hover:scale-110 transition-all duration-200"
            >
              <FaLinkedin />
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center w-full sm:w-auto bg-primary text-surface px-8 py-3 rounded-lg font-semibold hover:bg-primary-hover hover:scale-[1.02] transition-all shadow-md"
            >
              View My Projects
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center w-full sm:w-auto border border-primary bg-surface text-primary px-8 py-3 rounded-lg font-semibold hover:bg-secondary hover:scale-[1.02] transition-all shadow-sm"
            >
              Let&apos;s Work Together
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}