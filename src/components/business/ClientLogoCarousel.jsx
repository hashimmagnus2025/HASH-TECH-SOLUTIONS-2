"use client";

import { useCallback, useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import ClientLogoCard from "@/components/business/ClientLogoCard";

/**
 * Single-row, swipeable version of the client-logo grid — used wherever
 * the row needs to stay compact (home page) instead of wrapping into a
 * full grid (the dedicated /projects page still uses the grid).
 *
 * Auto-advances one card at a time on a timer and loops back to the start
 * at the end. Pauses while the pointer/touch is on the row so a reader is
 * never yanked mid-look. The manual arrow advances one card too.
 */
const AUTO_ADVANCE_MS = 2800;
const GAP_PX = 20; // matches gap-5 (1.25rem)

export default function ClientLogoCarousel({ projects }) {
  const scrollRef = useRef(null);
  const pausedRef = useRef(false);

  const advance = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const firstCard = el.querySelector("[data-logo-card]");
    const step = firstCard ? firstCard.offsetWidth + GAP_PX : el.clientWidth;
    const maxLeft = el.scrollWidth - el.clientWidth;
    if (el.scrollLeft >= maxLeft - 4) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      el.scrollBy({ left: step, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!pausedRef.current && !document.hidden) advance();
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [advance]);

  const pause = () => { pausedRef.current = true; };
  const resume = () => { pausedRef.current = false; };

  return <div className="flex flex-col gap-4">
      <div
        ref={scrollRef}
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocusCapture={pause}
        onBlurCapture={resume}
        onTouchStart={pause}
        onTouchEnd={resume}
        className="flex gap-5 overflow-x-auto pb-1 [scrollbar-width:none] snap-x snap-mandatory [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map(project => <div key={project.id} data-logo-card className="w-60 shrink-0 snap-start sm:w-72">
            <ClientLogoCard project={project} />
          </div>)}
      </div>
      <div className="flex justify-end">
        <button type="button" onClick={advance} aria-label="Show next clients" className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-fg-on-dark transition-transform hover:-translate-y-0.5 hover:bg-primary-dim">
          <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>;
}
