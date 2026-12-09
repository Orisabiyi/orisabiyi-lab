"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Github,
  Layers,
  LayoutGrid,
  Linkedin,
  Mail,
  PenLine,
  Star,
  Twitter,
  type LucideIcon,
} from "lucide-react";
import { SITE } from "@/data/constants";
import { cn } from "@/lib/utils";

const tabs: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "Home", icon: Star },
  { href: "/works", label: "Works", icon: LayoutGrid },
  { href: "/blog", label: "Blog", icon: PenLine },
  { href: "/journal", label: "Journal", icon: BookOpen },
  { href: "/stack", label: "Stack", icon: Layers },
];

const socials: { href: string; label: string; icon: LucideIcon }[] = [
  { href: SITE.social.GitHub, label: "GitHub", icon: Github },
  { href: SITE.social.LinkedIn, label: "LinkedIn", icon: Linkedin },
  { href: SITE.social.Twitter, label: "Twitter", icon: Twitter },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Floating toolbar: a strip of tabs on the left, socials and Contact on the right. */
export function Nav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="sticky top-0 z-50">
      {/* Same width and side padding as <main>, so the bar lines up with the page content */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-3 md:pt-4">
        <div className="flex items-stretch justify-between border-2 border-ink bg-white shadow-neo">
          <ul className="flex items-stretch">
            {tabs.map(({ href, label, icon: Icon }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href} className="flex border-r-2 border-ink">
                  <Link
                    href={href}
                    aria-label={label}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative flex items-center gap-2 px-3 md:px-4 h-11 text-[11px] font-bold uppercase tracking-widest transition-colors",
                      active ? "bg-neo-yellow" : "hover:bg-paper"
                    )}
                  >
                    <Icon
                      aria-hidden
                      className={cn(
                        "w-4 h-4 shrink-0 transition-transform duration-200",
                        active ? "fill-ink/10" : "group-hover:-rotate-12"
                      )}
                    />
                    {/* Labels show on sm and up; on phones only the current tab is labelled */}
                    <span className={active ? "inline" : "hidden sm:inline"}>{label}</span>
                    {active && (
                      <span
                        aria-hidden
                        className="absolute -top-[5px] -right-[5px] w-2.5 h-2.5 bg-riso-red border-2 border-ink"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center">
            <ul className="hidden lg:flex items-center gap-2 px-3">
              {socials.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center justify-center w-8 h-8 border-2 border-ink bg-white shadow-neo-btn transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none hover:bg-neo-yellow"
                  >
                    <Icon aria-hidden className="w-4 h-4" />
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              aria-label="Contact"
              aria-current={isActive(pathname, "/contact") ? "page" : undefined}
              className={cn(
                "group relative flex items-center gap-2 h-full px-3 md:px-4 border-l-2 border-ink text-[11px] font-bold uppercase tracking-widest transition-colors",
                isActive(pathname, "/contact") ? "bg-neo-yellow" : "bg-ink text-white hover:bg-riso-red"
              )}
            >
              <span className="relative flex w-2 h-2" aria-hidden>
                <span className="absolute inset-0 rounded-full bg-riso-red animate-ping opacity-75 group-hover:bg-white" />
                <span className="relative w-2 h-2 rounded-full bg-riso-red group-hover:bg-white" />
              </span>
              <Mail aria-hidden className="w-4 h-4 sm:hidden" />
              <span className="hidden sm:inline">Contact</span>
              {isActive(pathname, "/contact") && (
                <span
                  aria-hidden
                  className="absolute -top-[5px] -right-[5px] w-2.5 h-2.5 bg-riso-red border-2 border-ink"
                />
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
