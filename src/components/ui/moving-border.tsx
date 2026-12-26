"use client";

import * as React from "react";
import { Slot } from "radix-ui";
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

type MovingBorderProps = {
  children: React.ReactNode;
  duration?: number;
  rx?: string;
  ry?: string;
};

export function MovingBorder({ children, duration = 3000, rx = "30%", ry = "30%" }: MovingBorderProps) {
  const pathRef = React.useRef<SVGRectElement>(null);
  const progress = useMotionValue(0);
  const reduceMotion = useReducedMotion();

  useAnimationFrame((time) => {
    if (reduceMotion) return;
    try {
      const length = pathRef.current?.getTotalLength();
      if (length && Number.isFinite(length) && length > 0) {
        progress.set((time * (length / duration)) % length);
      }
    } catch {
      // SVG geometry may be unavailable until the button has a rendered size.
    }
  });

  const x = useTransform(progress, (value) => {
    try {
      return pathRef.current?.getPointAtLength(value).x ?? 0;
    } catch {
      return 0;
    }
  });
  const y = useTransform(progress, (value) => {
    try {
      return pathRef.current?.getPointAtLength(value).y ?? 0;
    } catch {
      return 0;
    }
  });
  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`;

  return (
    <>
      {!reduceMotion && (
        <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <rect fill="none" width="100%" height="100%" rx={rx} ry={ry} ref={pathRef} />
        </svg>
      )}
      {!reduceMotion && (
        <motion.span aria-hidden="true" className="absolute left-0 top-0 inline-block" style={{ transform }}>
          {children}
        </motion.span>
      )}
    </>
  );
}

type MovingBorderButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  asChild?: boolean;
  borderRadius?: string;
  borderDuration?: number;
  borderClassName?: string;
  containerClassName?: string;
};

export function MovingBorderButton({
  asChild = false,
  borderRadius = "0.75rem",
  borderDuration = 3000,
  borderClassName,
  containerClassName,
  className,
  children,
  style,
  ...props
}: MovingBorderButtonProps) {
  const Component = asChild ? Slot.Root : "button";
  const [borderActive, setBorderActive] = React.useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <span
      className={cn("group/moving-border relative isolate inline-flex overflow-hidden p-px", containerClassName)}
      style={{ borderRadius }}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setBorderActive(true);
      }}
      onPointerLeave={() => setBorderActive(false)}
      onFocusCapture={() => setBorderActive(true)}
      onBlurCapture={() => setBorderActive(false)}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] bg-border">
        {borderActive && !reduceMotion && (
          <MovingBorder duration={borderDuration}>
            <span className={cn("block size-10 rounded-full bg-[radial-gradient(circle,var(--brand-gold)_0%,transparent_68%)] opacity-90", borderClassName)} />
          </MovingBorder>
        )}
      </span>
      <Component
        className={cn("relative z-10", className)}
        style={{ ...style, borderRadius: `calc(${borderRadius} - 1px)` }}
        {...props}
      >
        {children}
      </Component>
    </span>
  );
}

export const Button = MovingBorderButton;
