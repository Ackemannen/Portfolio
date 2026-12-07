import { useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePic from "../assets/me/profilePic.jpg";
import { projects } from "../projects";

const collaboard = projects.find((p) => p.title === "Collaboard");

const Hero = () => {
  const note = useRef<HTMLDivElement>(null);

  // Drag the sticky note anywhere inside the hero. The position lives on the element, so no re-renders.
  const drag = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = note.current;
    if (!el || e.button !== 0 || (e.target as Element).closest("a")) return;

    const area = el.closest("section")!.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    const x = Number(el.dataset.x ?? 0);
    const y = Number(el.dataset.y ?? 0);
    const { clientX: startX, clientY: startY } = e;
    const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
    const listeners = new AbortController();

    el.setPointerCapture(e.pointerId);
    el.dataset.dragging = "";
    el.addEventListener(
      "pointermove",
      (ev) => {
        const nx = x + clamp(ev.clientX - startX, area.left - box.left, area.right - box.right);
        const ny = y + clamp(ev.clientY - startY, area.top - box.top, area.bottom - box.bottom);
        el.style.translate = `${nx}px ${ny}px`;
        el.dataset.x = String(nx);
        el.dataset.y = String(ny);
      },
      { signal: listeners.signal }
    );
    const stop = () => {
      listeners.abort();
      delete el.dataset.dragging;
    };
    el.addEventListener("pointerup", stop, { signal: listeners.signal });
    el.addEventListener("pointercancel", stop, { signal: listeners.signal });
  };

  return (
    <section id="hero">
      <div className="page grid min-h-[calc(100dvh-4rem)] items-center gap-x-8 gap-y-16 pt-10 pb-24 md:pt-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="text-[clamp(2.75rem,1.5rem+4.4vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.04em]">
            <span className="rise block">I build web apps</span>{" "}
            <span className="rise block [--i:1]">
              people use <span className="mark">together</span>.
            </span>
          </h1>
          <p className="rise mt-7 max-w-[40ch] text-lg leading-relaxed text-muted-foreground [--i:2] md:text-xl">
            I'm Axel Jansson Åhlén, a web developer focused on React and realtime
            features. Open to new roles.
          </p>
          <div className="rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 [--i:3]">
            <Button
              asChild
              size="lg"
              className="h-12 px-6 text-base font-semibold transition-[translate,background-color] hover:-translate-y-0.5 active:translate-y-px"
            >
              <a href="#projects">
                View projects <ArrowRight />
              </a>
            </Button>
            <a href="#contact" className="link text-[17px] font-medium">
              Contact me
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[26rem] pb-16 lg:col-span-5 lg:mr-0">
          <figure className="print tape drop ml-auto w-[82%] [--tilt:-3deg]">
            <img
              src={profilePic}
              alt="Axel Jansson Åhlén smiling in front of pink blossoms"
              width={1016}
              height={726}
              fetchPriority="high"
              className="aspect-[4/5] w-full rounded-[3px] object-cover object-[47%_30%]"
            />
          </figure>
          {collaboard && (
            <div
              ref={note}
              onPointerDown={drag}
              className="note drop absolute bottom-0 left-0 w-[15rem] cursor-grab touch-none p-5 select-none [--i:2] [--tilt:3deg]"
            >
              <p className="text-[15px] leading-snug">
                Drag this note around. In Collaboard a whole team can do that
                together, live.
              </p>
              <a
                href={collaboard.live}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4"
              >
                Try Collaboard <ArrowUpRight className="size-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
