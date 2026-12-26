"use client";

import { motion, useReducedMotion } from "motion/react";
import { FaWhatsappSquare } from "react-icons/fa";
import { siteConfig } from "@/config/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppButton() {
  const href = getWhatsAppUrl();
  const reduceMotion = useReducedMotion();
  if (!href) return null;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.name} on WhatsApp`}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.82, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { scale: 1.06 }}
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
      transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed bottom-[calc(env(safe-area-inset-bottom)+1rem)] right-[calc(env(safe-area-inset-right)+4.75rem)] z-40 inline-flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-12px_rgba(0,0,0,.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <FaWhatsappSquare aria-hidden="true" className="size-8" />
      <span className="pointer-events-none absolute right-full mr-3 w-max rounded-full bg-[#242424] px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
        Chat on WhatsApp
      </span>
    </motion.a>
  );
}
