"use client";
import type { ReactNode } from "react";
import { FadeIn } from "./fade-in";
export function AnimatedSection({ children, className }: { children: ReactNode; className?: string }) { return <FadeIn className={className}>{children}</FadeIn>; }
