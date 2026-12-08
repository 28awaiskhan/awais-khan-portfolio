"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shape } from "@/components/shape";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const interests = [
  "Reading Books",
  "Historical Places",
  "Football",
  "Meditation",
  "Nightly Exercise",
  "Tech",
  "Learning",
  "Exploring",
];

const steps = [-2, -1, 0, 1, 2, 1, 0, -1];

export function Life() {
  const rootRef = useRef<HTMLDivElement>(null);
  const interestsRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const shapeScrollRef = useRef<HTMLDivElement>(null);
  const shapeFloatRef = useRef<HTMLDivElement>(null);
  const idealRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const interestsSection = interestsRef.current;
      const viewport = viewportRef.current;
      const list = listRef.current;
      if (!interestsSection || !viewport || !list) return;

      const words = gsap.utils.toArray<HTMLElement>(".life__word");
      const media = gsap.matchMedia();

      media.add(
        "(min-width: 701px) and (prefers-reduced-motion: no-preference)",
        () => {
          let activeIndex = -1;

          const updateActive = (index: number, immediate = false) => {
            if (index === activeIndex) return;
            activeIndex = index;

            words.forEach((word, wordIndex) => {
              word.classList.toggle("is-active", wordIndex === index);
              if (wordIndex === index) {
                word.setAttribute("aria-current", "true");
              } else {
                word.removeAttribute("aria-current");
              }
            });

            const word = words[index];
            if (!word) return;
            const y =
              viewport.clientHeight / 2 -
              (word.offsetTop + word.offsetHeight / 2);

            if (immediate) gsap.set(list, { y });
            else {
              gsap.to(list, {
                y,
                duration: 0.45,
                ease: "power2.out",
                overwrite: "auto",
              });
            }
          };

          const floatTween = gsap.to(shapeFloatRef.current, {
            y: 12,
            rotation: 7,
            duration: 7,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            paused: true,
          });

          updateActive(0, true);

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: interestsSection,
              start: "top top",
              end: () =>
                `+=${(interests.length - 1) * window.innerHeight * 0.55}`,
              pin: true,
              anticipatePin: 1,
              scrub: 0.5,
              invalidateOnRefresh: true,
              snap: {
                snapTo: 1 / (interests.length - 1),
                duration: { min: 0.1, max: 0.35 },
                delay: 0.08,
                ease: "power1.inOut",
              },
              onUpdate: (self) => {
                const index = Math.round(
                  self.progress * (interests.length - 1),
                );
                updateActive(index);
              },
              onRefresh: (self) => {
                const index = Math.round(
                  self.progress * (interests.length - 1),
                );
                activeIndex = -1;
                updateActive(index, true);
              },
              onToggle: (self) => {
                if (self.isActive) floatTween.play();
                else floatTween.pause();
              },
            },
          });

          timeline.to(
            shapeScrollRef.current,
            { rotation: 150, duration: 1, ease: "none" },
            0,
          );

          return () => {
            floatTween.kill();
            words.forEach((word) => word.removeAttribute("aria-current"));
          };
        },
      );

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          idealRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: idealRef.current,
              start: "top 88%",
              end: "top 58%",
              scrub: true,
            },
          },
        );
      });

      return () => media.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="life section-dark">
      <section
        ref={interestsRef}
        id="life"
        className="life__interests"
        aria-labelledby="life-title"
      >
        <div className="life__pin">
          <div className="container life__layout">
            <h2 id="life-title" className="life__label">
              Outside of code, I love:
            </h2>

            <div ref={viewportRef} className="life__viewport">
              <ol ref={listRef} className="life__list">
                {interests.map((interest, index) => (
                  <li
                    className={`life__word${index === 0 ? " is-active" : ""}`}
                    key={interest}
                    style={{ "--step": steps[index] } as React.CSSProperties}
                  >
                    {interest}
                  </li>
                ))}
              </ol>
            </div>

            <div ref={shapeScrollRef} className="life__shape" aria-hidden="true">
              <div ref={shapeFloatRef}>
                <Shape type="plus" color="amber" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={idealRef} className="life__ideal" aria-label="My ideal">
        <p>My ideal is Hazrat Muhammad (SAW).</p>
      </section>
    </div>
  );
}
