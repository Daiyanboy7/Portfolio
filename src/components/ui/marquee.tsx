"use client";

import { cn } from "@/lib/utils";
import React, { type FC, type HTMLAttributes } from "react";

interface MarqueeProps extends HTMLAttributes<HTMLDivElement> {
  vertical?: boolean;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children: React.ReactNode;
  repeat?: number;
}

const Marquee: FC<MarqueeProps> = ({
  vertical = false,
  reverse = false,
  pauseOnHover = false,
  className,
  children,
  repeat = 4,
  ...props
}) => {
  const containerClasses = cn(
    "flex w-full overflow-hidden [--duration:40s] [--gap:1rem]",
    {
      "flex-col": vertical,
      "flex-row": !vertical,
    },
    className,
  );

  const marqueeClasses = cn("flex shrink-0 justify-around min-w-full", {
    "animate-marquee-vertical flex-col": vertical,
    "animate-marquee flex-row": !vertical,
    "[animation-direction:reverse]": reverse,
    "group-hover:[animation-play-state:paused]": pauseOnHover,
  });

  return (
    <div
      {...props}
      className={cn(containerClasses, "group")}
    >
      {Array(repeat)
        .fill(0)
        .map((_, i) => (
          <div key={i} className={marqueeClasses}>
            {children}
          </div>
        ))}
    </div>
  );
};

export default Marquee;
