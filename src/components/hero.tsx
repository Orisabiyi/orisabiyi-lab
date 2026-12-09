import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import avatarImg from "@/assets/david-pic-1.webp";
import avatarCapImg from "@/assets/david-pic-4.webp";
import { cn } from "@/lib/utils";

/** Hand-drawn arrow pointing up and to the right. Mirror with -scale-x-100. */
function Arrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 48 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("w-12 h-10 text-ink", className)}
    >
      <path d="M4 36c6-2 14-8 20-15 5-6 9-11 16-15" />
      <path d="M30 5.5 40 6l-3.5 9.5" />
    </svg>
  );
}

/** A red design-tool selection frame with square handles on each corner. */
function SelectionFrame({ children }: { children: React.ReactNode }) {
  const handle = "absolute w-3 h-3 bg-white border-2 border-riso-red";
  return (
    <div className="relative border-2 border-riso-red px-4 py-3 md:px-8 md:py-5">
      <span aria-hidden className={cn(handle, "-top-[7px] -left-[7px]")} />
      <span aria-hidden className={cn(handle, "-top-[7px] -right-[7px]")} />
      <span aria-hidden className={cn(handle, "-bottom-[7px] -left-[7px]")} />
      <span aria-hidden className={cn(handle, "-bottom-[7px] -right-[7px]")} />
      {children}
    </div>
  );
}

/** A small tilted photo tile floating beside the headline (md and up). */
function AvatarTile({ src, className }: { src: StaticImageData; className?: string }) {
  return (
    <Image
      src={src}
      alt=""
      priority
      sizes="80px"
      className={cn(
        "hidden md:block absolute w-16 h-16 lg:w-20 lg:h-20 object-cover border-2 border-ink shadow-neo-sm bg-white transition-transform duration-200 hover:rotate-0",
        className
      )}
    />
  );
}

const pill =
  "px-2.5 py-1 border-2 border-ink bg-white shadow-neo-btn text-[11px] font-bold uppercase tracking-widest";

const sticker =
  "inline-block whitespace-nowrap px-3 py-1 border-2 border-ink shadow-neo-sm font-hand text-xl md:text-2xl leading-none transition-transform duration-200 hover:rotate-0";

export function Hero() {
  return (
    <section className="relative mb-12 md:mb-16 pt-4 md:pt-10 text-center">
      <AvatarTile src={avatarImg} className="left-[3%] top-[64%] -rotate-6" />
      <AvatarTile src={avatarCapImg} className="right-[3%] top-[54%] rotate-6" />

      <p className="font-hand text-2xl md:text-3xl leading-none -rotate-2 mb-3">my name is</p>

      {/* Name + annotations */}
      <div className="relative mx-auto w-fit">
        <span className={cn(pill, "hidden md:inline-block absolute bottom-full mb-10 -left-10 -rotate-3")}>
          Ships to production
        </span>
        <span className={cn(pill, "hidden md:inline-block absolute bottom-full mb-10 -right-10 rotate-2")}>
          Sweats the edge cases
        </span>

        <SelectionFrame>
          <h1 className="font-display font-black display-hero leading-[0.86] tracking-[-0.04em] text-[clamp(48px,11vw,132px)] m-0">
            Orisabiyi
            <br />
            David<span className="text-riso-red">.</span>
          </h1>
        </SelectionFrame>

        {/* Stickers sit in a row on mobile and point at the frame from below on desktop */}
        <div className="mt-6 flex justify-center gap-3 md:mt-0 md:block">
          <div className="md:absolute md:top-full md:right-[88%] md:mt-7">
            <Arrow className="hidden md:block absolute bottom-full left-full -ml-6" />
            <span className={cn(sticker, "bg-neo-yellow -rotate-3")}>Software Engineer</span>
          </div>
          <div className="md:absolute md:top-full md:left-[88%] md:mt-7">
            <Arrow className="hidden md:block absolute bottom-full right-full -mr-6 -scale-x-100" />
            <span className={cn(sticker, "bg-blueprint text-white rotate-2")}>Lagos, NG</span>
          </div>
        </div>
      </div>

      <p className="mt-8 md:mt-20 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
        <span className="w-2 h-2 bg-riso-red rounded-full animate-pulse" />
        Open to remote roles worldwide
      </p>

      <h2 className="mt-6 mx-auto max-w-[20ch] font-semibold tracking-tight leading-[1.1] text-[clamp(26px,3.6vw,44px)]">
        I build software that holds up past the happy path
        <span className="text-riso-red">.</span>
      </h2>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/contact" className="btn-neo bg-neo-yellow">
          Get in touch &rarr;
        </Link>
        <Link href="/works" className="btn-neo bg-white">
          See my work
        </Link>
      </div>
    </section>
  );
}
