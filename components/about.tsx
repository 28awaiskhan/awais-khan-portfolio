"use client";

import Image from "next/image";
import { Fragment, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SocialLinks } from "@/components/social-links";
import avatarImage from "@/public/images/avatar.jpg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const paragraphs = [
  "I am a frontend developer who works with Next.js, WordPress, Shopify, and simple HTML, CSS, Bootstrap and JavaScript websites. I am constantly learning, and I love technology, learning and exploring. I have studied Prompt Engineering and Vibe Coding, and I now have solid hands-on skill in both and apply them in my work.",
  "Recently I have also started Social Media Marketing. I plan and create AI-generated images and AI-generated videos, use them to market apps and brands, and edit videos in CapCut at a very good level.",
];

function RevealParagraph({
  text,
  includeAvatar = false,
}: {
  text: string;
  includeAvatar?: boolean;
}) {
  return (
    <p className="about__paragraph">
      {text.split(" ").map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="about__word">{word}</span>{" "}
          {includeAvatar && index === 4 && (
            <>
              <span className="about__avatar">
                <Image
                  src={avatarImage}
                  alt="Awais Khan"
                  width={400}
                  height={400}
                  sizes="(max-width: 700px) 34px, 54px"
                />
              </span>{" "}
            </>
          )}
        </Fragment>
      ))}
    </p>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const words = gsap.utils.toArray<HTMLElement>(".about__word");
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        gsap.set(words, { opacity: 1 });
        return;
      }

      gsap.fromTo(
        words,
        { opacity: 0.42 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 70%",
            scrub: 0.5,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="about section-dark"
      aria-labelledby="about-title"
    >
      <div className="container">
        <h2 id="about-title" className="section-label about__label">
          About Me
        </h2>
        <div className="about__content">
          <RevealParagraph text={paragraphs[0]} includeAvatar />
          <RevealParagraph text={paragraphs[1]} />
        </div>

        <div className="about__connect">
          <span className="about__line" aria-hidden="true" />
          <div className="about__connect-content">
            <SocialLinks />
            <span className="about__connect-label">Connect With Me</span>
          </div>
          <span className="about__line" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
