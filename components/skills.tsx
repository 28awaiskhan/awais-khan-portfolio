"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import web1 from "@/public/images/skill-web-1.jpg";
import web2 from "@/public/images/skill-web-2.jpg";
import web3 from "@/public/images/skill-web-3.jpg";
import ai1 from "@/public/images/skill-ai-1.jpg";
import ai2 from "@/public/images/skill-ai-2.jpg";
import ai3 from "@/public/images/skill-ai-3.jpg";
import media1 from "@/public/images/skill-media-1.jpg";
import media2 from "@/public/images/skill-media-2.jpg";
import media3 from "@/public/images/skill-media-3.jpg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const skills = [
  "Next.js",
  "WordPress",
  "Shopify",
  "HTML",
  "CSS",
  "Bootstrap",
  "JavaScript",
  "Prompt Engineering",
  "Vibe Coding",
  "Social Media Marketing",
  "AI Image Generation",
  "AI Video Generation",
  "CapCut Editing",
];

const groups = [
  {
    name: "Web Development",
    start: 0,
    end: 6,
    images: [
      { src: web1, alt: "JavaScript code on a dark screen" },
      { src: web2, alt: "Colorful code on a developer screen" },
      { src: web3, alt: "Laptop keyboard and code on screen" },
    ],
  },
  {
    name: "AI-Assisted Building",
    start: 7,
    end: 8,
    images: [
      { src: ai1, alt: "Abstract artificial intelligence artwork" },
      { src: ai2, alt: "AI language model illustration" },
      { src: ai3, alt: "Three-dimensional AI lettering" },
    ],
  },
  {
    name: "Marketing & Video",
    start: 9,
    end: 12,
    images: [
      { src: media1, alt: "Video editing timeline on a screen" },
      { src: media2, alt: "Digital artist creating artwork" },
      { src: media3, alt: "Designer working on digital content" },
    ],
  },
];

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      const list = listRef.current;
      if (!section || !stage || !list) return;

      const words = gsap.utils.toArray<HTMLElement>(".skills__word");
      const strips = gsap.utils.toArray<HTMLElement>(".skills__strip");
      const media = gsap.matchMedia();

      media.add(
        "(min-width: 701px) and (prefers-reduced-motion: no-preference)",
        () => {
          let activeIndex = -1;

          const positionList = (index: number, immediate = false) => {
            const word = words[index];
            if (!word) return;

            const y =
              stage.clientHeight / 2 -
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

            const groupIndex = groups.findIndex(
              (group) => index >= group.start && index <= group.end,
            );
            const group = groups[groupIndex];
            const localProgress =
              (index - group.start) / Math.max(1, group.end - group.start);
            const slideDistance = Math.min(180, window.innerWidth * 0.16);

            strips.forEach((strip, stripIndex) => {
              strip.classList.toggle("is-active", stripIndex === groupIndex);
              gsap.to(strip, {
                opacity: stripIndex === groupIndex ? 0.55 : 0,
                duration: immediate ? 0 : 0.3,
                overwrite: "auto",
              });
            });

            gsap.to(strips[groupIndex], {
              x: (0.5 - localProgress) * slideDistance,
              duration: immediate ? 0 : 0.45,
              ease: "power2.out",
              overwrite: "auto",
            });

            positionList(index, immediate);
          };

          gsap.set(strips, { xPercent: -50, yPercent: -50, opacity: 0 });
          updateActive(0, true);

          const trigger = ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: () =>
              `+=${(skills.length - 1) * window.innerHeight * 0.55}`,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: {
              snapTo: 1 / (skills.length - 1),
              duration: { min: 0.1, max: 0.35 },
              delay: 0.08,
              ease: "power1.inOut",
            },
            onUpdate: (self) => {
              const index = Math.round(
                self.progress * (skills.length - 1),
              );
              updateActive(index);
            },
            onRefresh: (self) => {
              const index = Math.round(
                self.progress * (skills.length - 1),
              );
              activeIndex = -1;
              updateActive(index, true);
            },
          });

          return () => {
            trigger.kill();
            words.forEach((word) => word.removeAttribute("aria-current"));
          };
        },
      );

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="skills"
      aria-labelledby="skills-title"
    >
      <div className="skills__pin">
        <h2 id="skills-title" className="section-label skills__header">
          Skills
        </h2>

        <div ref={stageRef} className="skills__stage">
          <div className="skills__strips">
            {groups.map((group, groupIndex) => (
              <div
                className={`skills__strip${groupIndex === 0 ? " is-active" : ""}`}
                key={group.name}
              >
                {group.images.map((image) => (
                  <Image
                    key={image.alt}
                    src={image.src}
                    alt={image.alt}
                    width={480}
                    height={360}
                    sizes="120px"
                  />
                ))}
              </div>
            ))}
          </div>

          <ol ref={listRef} className="skills__list">
            {skills.map((skill, index) => (
              <li
                className={`skills__word${index === 0 ? " is-active" : ""}`}
                key={skill}
              >
                {skill}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
