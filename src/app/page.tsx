import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { SITE, stats, techStack } from "@/data/constants";
import { projects } from "@/data/projects";
import { Footer } from "@/components/footer";
import { BlogCard } from "@/components/blog-card";
import { JournalCard } from "@/components/journal-card";
import { ExperienceSection } from "@/components/experience-section";
import { Hero } from "@/components/hero";
import { WhatsUpSection } from "@/components/whats-up-section";

const socials = [
  { label: "GitHub", href: SITE.social.GitHub, icon: Github },
  { label: "LinkedIn", href: SITE.social.LinkedIn, icon: Linkedin },
  { label: "Twitter", href: SITE.social.Twitter, icon: Twitter },
  { label: "Email", href: `mailto:${SITE.email}`, icon: Mail },
];

export default function HomePage() {
  const totalTech = Object.values(techStack).flat().length;

  return (
    <div className="animate-page-in">
      <Hero />
      <WhatsUpSection />

      <div className="relative mb-12 md:mb-16">
        <div className="border-t-2 border-ink" />
        <div className="absolute -top-[7px] left-0 w-3 h-3 bg-riso-red border-2 border-ink" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="card-neo !bg-neo-yellow">
          <h3 className="text-2xl font-black mb-4">Connect</h3>
          <ul className="space-y-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 font-bold"
                >
                  <span className="relative flex-shrink-0 w-10 h-10 border-2 border-ink bg-white shadow-neo-btn flex items-center justify-center transition-all group-hover:translate-x-[2px] group-hover:translate-y-[2px] group-hover:shadow-none">
                    <Icon className="w-5 h-5" />
                    <span className="absolute -top-[5px] -right-[5px] w-2.5 h-2.5 bg-riso-red border border-ink" />
                  </span>
                  <span className="group-hover:underline">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Featured: Common Chronicles ── */}
        <div className="md:col-span-2 card-neo overflow-hidden !p-0">
          <div className="h-2 bg-riso-red border-b-[3px] border-ink" />
          <div className="p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-riso-red mb-2">
              Community
            </p>
            <h3 className="text-2xl font-black mb-1">Common Chronicles</h3>
            <p className="text-lg mb-6 opacity-75">
              A community for builders, creatives, and storytellers who make
              things and tell real stories. Built the content bot, organized
              events, and growing the Discord.
            </p>

            <Link
              href="https://commonchronicles.live/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neo bg-riso-red"
            >
              Learn More &rarr;
            </Link>
          </div>
        </div>

        {/* ── Blog ── */}
        <BlogCard />

        {/* ── Projects Preview ── */}
        <div className="card-neo flex flex-col text-center">
          <h3 className="text-2xl font-black mb-4">Projects</h3>
          <div className="flex-1 mb-4">
            {projects.slice(0, 3).map((p) => (
              <div key={p.slug} className="mb-3">
                <p className="font-bold leading-tight">{p.title}</p>
                <p className="text-sm opacity-75">{p.category}</p>
              </div>
            ))}
          </div>
          <Link href="/works" className="btn-neo bg-white mx-auto">
            View All Projects
          </Link>
        </div>

        {/* ── Journal (Substack) ── */}
        <JournalCard />

        {/* ── Experience ── */}
        <ExperienceSection className="md:col-span-3" showResume />

        {/* ── Stats Row: Stack / Projects / Hackathon ── */}
        {
          stats.map((stat, i) => (
            <Link
              key={i}
              href={stat.href}
              className="card-neo flex flex-col justify-center items-center text-center"
            >
              <p className="text-xs font-bold uppercase tracking-widest opacity-60 mb-1">
                {stat.label}
              </p>
              <span
                className="font-display font-black text-7xl leading-none mb-2 display-num"
              >
                {stat.number}
              </span>
              <p className="text-sm opacity-75 font-semibold">
                {stat.label}
              </p>
            </Link>
          ))
        }

        {/* ── Stack Preview ── */}
        <div className="card-neo flex flex-col justify-center items-center text-center">
          <p className="text-xs font-bold uppercase tracking-widest opacity-60 mb-1">
            Stack
          </p>
          <h3 className="text-2xl font-black mb-4">Programming</h3>
          <span
            className="font-display font-black text-7xl leading-none mb-2 display-num"
          >
            {totalTech}
          </span>
          <p className="text-sm opacity-75 font-semibold mb-4">
            technologies in active use
          </p>
          <Link href="/stack" className="btn-neo bg-white">
            View Stack
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
