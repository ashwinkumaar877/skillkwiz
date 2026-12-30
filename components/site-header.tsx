"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header className="w-full sticky top-0 left-0 z-50 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-center">
        <nav
          aria-label="Main navigation"
          className="w-full md:w-auto md:min-w-[680px] lg:min-w-[740px] bg-[#335f92] text-white rounded-b-2xl md:rounded-b-3xl shadow-md px-5 sm:px-8 py-2.5"
        >
          <div className="flex items-center justify-between gap-6">
            {/* Brand: white circular logo badge + SkillKwiz + tagline */}
            <Link
              href="/"
              className="flex items-center gap-2.5 shrink-0"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm p-1 shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="SkillKwiz Logo"
                  width={86}
                  height={55}
                  priority
                  className="w-full h-auto object-contain"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-sm sm:text-[15px] font-bold tracking-wide text-white">
                  SkillKwiz
                </span>
                <span className="text-[10px] text-blue-100 leading-none">
                  How much do you know?
                </span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-7 lg:gap-9">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href) ||
                      (item.href === "/blog" &&
                        pathname.startsWith("/resources"));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-[#f6c648] font-semibold"
                        : "text-white hover:text-[#f6c648]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="md:hidden p-1.5 rounded-md text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
              onClick={toggleMenu}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-3 pt-2 border-t border-white/15 flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href) ||
                      (item.href === "/blog" &&
                        pathname.startsWith("/resources"));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? "text-[#f6c648] bg-white/10 font-semibold"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
