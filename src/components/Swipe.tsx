"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Children, type ReactNode, useRef } from "react";

/**
 * A list that turns into a sideways, snapping row below 60rem, with a line
 * showing how far along it is. Wider than that it's a plain list, laid out by
 * `className`. Each item sets its own width for the row.
 */
export default function Swipe({
  as: List = "ul",
  className = "",
  children,
}: {
  as?: "ul" | "ol";
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLUListElement & HTMLOListElement>(null);
  const { scrollXProgress } = useScroll({ container: ref, axis: "x" });
  const count = Children.count(children);
  // Starts one item in, so it reads as "1 of 5" before anyone swipes.
  const seen = useTransform(scrollXProgress, (p) => (1 + p * (count - 1)) / count);

  return (
    // `contents` keeps wide layouts, like the about track, as if this weren't here.
    <div className="min-w-0 min-[60rem]:contents">
      <List ref={ref} className={`relative max-[60rem]:swipe ${className}`}>
        {children}
      </List>
      {count > 1 && (
        <div aria-hidden className="mt-6 h-0.5 bg-border min-[60rem]:hidden">
          <motion.div style={{ scaleX: seen }} className="h-full origin-left bg-accent" />
        </div>
      )}
    </div>
  );
}
