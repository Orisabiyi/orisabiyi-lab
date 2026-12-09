import { Layers, MapPinOff, Route, Sparkles, type LucideIcon } from "lucide-react";
import portraitImg from "@/assets/david-pic-2.webp";
import casualImg from "@/assets/david-pic-3.webp";
import { Polaroid } from "@/components/polaroid";
import { cn } from "@/lib/utils";

/** Zigzag left and right edges, like tape torn off a roll. */
const tornEdges =
  "polygon(0 0, 100% 0, calc(100% - 5px) 20%, 100% 40%, calc(100% - 5px) 60%, 100% 80%, calc(100% - 4px) 100%, 0 100%, 5px 80%, 0 60%, 5px 40%, 0 20%)";

const focusAreas: { label: string; icon: LucideIcon; color: string; tilt: string }[] = [
  { label: "Addresses off the map", icon: MapPinOff, color: "bg-neo-yellow text-ink", tilt: "-rotate-1" },
  { label: "Lagos traffic routing", icon: Route, color: "bg-riso-red text-white", tilt: "rotate-1" },
  { label: "AI that cites sources", icon: Sparkles, color: "bg-blueprint text-white", tilt: "rotate-1" },
  { label: "Full-stack web", icon: Layers, color: "bg-ink text-neo-yellow", tilt: "-rotate-1" },
];

function TornTag({ label, icon: Icon, color, tilt }: (typeof focusAreas)[number]) {
  return (
    <li className={cn("flex gap-1.5 transition-transform duration-200 hover:rotate-0", tilt)}>
      <span className={cn("px-5 py-2 text-base md:text-lg font-bold", color)} style={{ clipPath: tornEdges }}>
        {label}
      </span>
      <span
        aria-hidden
        className={cn("flex items-center px-3.5", color)}
        style={{ clipPath: tornEdges }}
      >
        <Icon className="w-5 h-5" />
      </span>
    </li>
  );
}

export function WhatsUpSection() {
  return (
    <section className="mb-12 md:mb-16">
      {/* Hand-drawn arc and label, as if sketched onto the page */}
      <svg aria-hidden viewBox="0 0 1000 40" preserveAspectRatio="none" className="w-full h-8 md:h-10 text-ink/40">
        <path
          d="M0 38 Q 500 -8 1000 30"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <p className="font-hand text-2xl md:text-3xl -rotate-2 mt-2 ml-2 md:ml-8">about me!</p>

      <div className="relative mt-8 md:mt-4 text-center">
        {/* Polaroids: an overlapping pair on small screens, one either side of the text on lg */}
        <div className="flex justify-center mb-10 lg:contents">
          <Polaroid
            src={portraitImg}
            alt="Orisabiyi David in a black tee and beanie"
            caption="lagos, 2026"
            tape="bg-blueprint/60"
            className="-rotate-3 lg:absolute lg:left-[2%] lg:top-[34%]"
          />
          <Polaroid
            src={casualImg}
            alt="Orisabiyi David smiling in a cream sweater"
            caption="off the clock"
            className="z-10 rotate-3 -ml-5 mt-4 lg:absolute lg:right-[2%] lg:top-[4%] lg:m-0"
          />
        </div>

        <h2 className="inline-block px-5 py-1 border-2 border-ink bg-white shadow-neo-btn text-2xl md:text-3xl font-semibold tracking-tight">
          what&rsquo;s up
        </h2>

        <p className="mt-8 mx-auto max-w-[34ch] font-hand text-[26px] md:text-[32px] leading-[1.3]">
          I&rsquo;m a software engineer in Lagos who gets a little too excited about the parts most
          people skip: the address that isn&rsquo;t on the map, the API that takes ten seconds to
          answer, the AI reply that needs a source. I like making hard things feel{" "}
          <span className="bg-neo-yellow px-1">boring and reliable</span>
          <span className="text-riso-red">.</span>
        </p>

        <ul className="mt-10 mx-auto max-w-2xl flex flex-wrap justify-center gap-x-4 gap-y-4">
          {focusAreas.map((area) => (
            <TornTag key={area.label} {...area} />
          ))}
        </ul>
      </div>
    </section>
  );
}
