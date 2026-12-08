"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shape } from "@/components/shape";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type FloatingShapeProps = {
  type: "clover" | "flower" | "blob" | "plus" | "knot";
  color: "mint" | "pink" | "sky" | "lilac" | "amber";
  className?: string;
};

export function FloatingShape({
  type,
  color,
  className,
}: FloatingShapeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !rootRef.current
      ) {
        return;
      }

      const floatTween = gsap.to(floatRef.current, {
        y: 12,
        rotation: 6,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        paused: true,
      });

      gsap.to(rootRef.current, {
        rotation: 32,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
          onToggle: (self) => {
            if (self.isActive) floatTween.play();
            else floatTween.pause();
          },
        },
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={className} aria-hidden="true">
      <div ref={floatRef} className="floating-shape__inner">
        <Shape type={type} color={color} />
      </div>
    </div>
  );
}
