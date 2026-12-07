import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

interface PolaroidProps {
  src: StaticImageData;
  alt: string;
  caption: string;
  /** Background class for the two tape strips. */
  tape?: string;
  className?: string;
}

/** A white Polaroid held on by two strips of tape. Straightens on hover. */
export function Polaroid({ src, alt, caption, tape = "bg-neo-yellow/85", className }: PolaroidProps) {
  const strip = "absolute -top-2 w-14 h-5 border border-ink/20";
  return (
    <figure className={cn("relative w-fit transition-transform duration-200 hover:rotate-0", className)}>
      <span aria-hidden className={cn(strip, tape, "-left-4 -rotate-[30deg]")} />
      <span aria-hidden className={cn(strip, tape, "-right-4 rotate-[30deg]")} />
      <div className="bg-white border-2 border-ink p-2 pb-1 shadow-neo">
        <Image
          src={src}
          alt={alt}
          sizes="176px"
          className="w-28 h-32 md:w-36 md:h-40 lg:w-40 lg:h-48 object-cover border border-ink/20"
        />
        <figcaption className="font-hand text-lg md:text-xl pt-1">{caption}</figcaption>
      </div>
    </figure>
  );
}
