"use client";
import Link from "next/link";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSubMenuOpen, setMobileSubMenuOpen] = useState<string | null>(null);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setMobileSubMenuOpen(null); // Reset submenus when closing
  };

  const toggleMobileSubMenu = (label: string) => {
    setMobileSubMenuOpen(mobileSubMenuOpen === label ? null : label);
  };

  const menuItems = [
    { href: "/about", label: "About" },
    {
      href: "/service/web-development",
      label: "Services",
      subMenu: [
        { href: "/service/social-media-service", label: "Social Media Marketing" },
        { href: "/service/web-development", label: "Web Development" },
        { href: "/service/ai-video-automation", label: "AI Video Automation" },
        { href: "/service/ai-video-automation/capcut-automation", label: "Claude + CapCut Automation" },
      ],
    },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
    { href: "/download", label: "Resume" },
    { href: "/pricing", label: "Pricing" },
    { href: "/blogs", label: "Blogs" },
  ];

  return (
    <nav className="fixed w-full bg-surface/90 backdrop-blur-sm z-50 border-b border-border">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="group relative block h-7 overflow-hidden text-xl font-heading font-bold text-primary">
            <span className="block transition-transform duration-300 group-hover:-translate-y-full">
              Shivansh&trade;
            </span>

            <span className="absolute inset-0 block translate-y-110 rotate-12 transition-transform duration-300 group-hover:translate-y-0 group-hover:rotate-0">
              Shivansh&trade;
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <div key={item.href} className="relative group py-2">
                <Link
                  href={item.href}
                  className="text-sm font-medium text-muted hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>

                {item.subMenu && (
                  <div
                    className="
                    absolute
                    left-0
                    top-full
                    hidden
                    group-hover:block
                    min-w-[260px]
                    rounded-xl
                    bg-surface
                    shadow-2xl
                    border
                    border-border
                    overflow-hidden
                    "
                  >
                    {item.subMenu.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="
                        block
                        px-5
                        py-3
                        text-sm
                        text-text
                        hover:bg-secondary/60
                        hover:text-primary
                        transition
                        "
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2 rounded-lg text-text hover:bg-secondary/60 transition-colors"
            onClick={toggleMobileMenu}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isMobileMenuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden bg-surface border-t border-border"
            >
              <div className="py-4 space-y-2 px-2">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="w-full"
                  >
                    {item.subMenu ? (
                      <div>
                        <button
                          onClick={() => toggleMobileSubMenu(item.label)}
                          className="flex items-center justify-between w-full py-2 px-4 rounded-lg hover:bg-secondary/60 text-text transition-colors text-left font-medium"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              mobileSubMenuOpen === item.label ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {mobileSubMenuOpen === item.label && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="pl-6 pr-4 overflow-hidden space-y-1 mt-1"
                            >
                              {item.subMenu.map((sub) => (
                                <Link
                                  key={sub.href}
                                  href={sub.href}
                                  className="block py-2 px-4 text-sm rounded-md text-muted hover:bg-secondary/60 hover:text-primary transition-colors"
                                  onClick={() => setIsMobileMenuOpen(false)}
                                >
                                  {sub.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        className="block py-2 px-4 rounded-lg text-text hover:bg-secondary/60 hover:text-primary transition-colors font-medium"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}