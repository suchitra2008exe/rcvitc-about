
import {
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children: ReactNode;
  vertical?: boolean;
  repeat?: number;
}

const marqueeCSS = `
  @keyframes rcvitc-marquee-horizontal {
    from { transform: translateX(0); }
    to { transform: translateX(calc(-100% - var(--gap, 1rem))); }
  }

  @keyframes rcvitc-marquee-vertical {
    from { transform: translateY(0); }
    to { transform: translateY(calc(-100% - var(--gap, 1rem))); }
  }

  .rcvitc-marquee-track {
    animation-name: rcvitc-marquee-horizontal;
    animation-duration: var(--duration, 40s);
    animation-timing-function: linear;
    animation-iteration-count: infinite;
  }

  .rcvitc-marquee[data-vertical="true"] .rcvitc-marquee-track {
    animation-name: rcvitc-marquee-vertical;
  }

  .rcvitc-marquee[data-reverse="true"] .rcvitc-marquee-track {
    animation-direction: reverse;
  }

  .rcvitc-marquee[data-pause-on-hover="true"]:hover .rcvitc-marquee-track,
  .rcvitc-marquee[data-pause-on-hover="true"]:focus-within .rcvitc-marquee-track {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    .rcvitc-marquee-track {
      animation-play-state: paused !important;
    }
  }
`;

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...props
}: MarqueeProps) {
  const repeatCount = Math.max(2, Math.floor(repeat));

  return (
    <>
      <style>{marqueeCSS}</style>

      <div
        {...props}
        data-reverse={reverse ? "true" : "false"}
        data-pause-on-hover={pauseOnHover ? "true" : "false"}
        data-vertical={vertical ? "true" : "false"}
        className={cn(
          "rcvitc-marquee group flex gap-(--gap) overflow-hidden p-2 [--duration:40s] [--gap:1rem]",
          {
            "flex-row": !vertical,
            "flex-col": vertical,
          },
          className
        )}
      >
        {Array.from({ length: repeatCount }, (_, i) => (
          <div
            key={i}
            aria-hidden={i > 0 || undefined}
            className={cn(
              "rcvitc-marquee-track flex shrink-0 justify-around gap-(--gap)",
              {
                "flex-row": !vertical,
                "flex-col": vertical,
              }
            )}
          >
            {children}
          </div>
        ))}
      </div>
    </>
  );
}
