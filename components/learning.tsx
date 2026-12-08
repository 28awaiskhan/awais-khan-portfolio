"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import agentsImage from "@/public/images/learn-agents.jpg";
import techImage from "@/public/images/learn-tech.jpg";
import cryptoImage from "@/public/images/learn-crypto.jpg";
import fullstackImage from "@/public/images/learn-fullstack.jpg";

const topics = [
  {
    title: "AI Agents",
    description:
      "Studying how to build and use AI agents at PIAIC, with the main focus on Claude and OpenAI.",
    image: agentsImage,
    alt: "AI robot using a laptop",
  },
  {
    title: "New technologies",
    description:
      "Researching emerging tools and trends beyond the main focus.",
    image: techImage,
    alt: "Illuminated technology circuit pathways",
  },
  {
    title: "Crypto, Blockchain & Cryptocurrency",
    description:
      "Reading and researching the space, with a strong interest in crypto trading.",
    image: cryptoImage,
    alt: "Three-dimensional market bar chart",
  },
  {
    title: "Fullstack Development",
    description:
      "Building towards complete end-to-end application skills.",
    image: fullstackImage,
    alt: "Organized developer desk with keyboard and monitor",
  },
];

export function Learning() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reducedMotion = useReducedMotion();
  const activeTopic = topics[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused || !isInView || reducedMotion) return;

    const interval = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % topics.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isInView, isPaused, reducedMotion]);

  const selectTab = (index: number, moveFocus = false) => {
    setActiveIndex(index);
    if (moveFocus) tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % topics.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + topics.length) % topics.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = topics.length - 1;
    }

    if (nextIndex === undefined) return;
    event.preventDefault();
    selectTab(nextIndex, true);
  };

  return (
    <section
      ref={sectionRef}
      id="learning"
      className="learning section-dark"
      aria-labelledby="learning-title"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      <div className="container">
        <div className="learning__heading-row">
          <h2 id="learning-title" className="section-heading">
            Currently Learning
          </h2>
          <p>What I&apos;m exploring now</p>
        </div>

        <div className="learning__window">
          <div className="learning__window-bar" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div
            className="learning__sidebar"
            role="tablist"
            aria-label="Learning topics"
          >
            {topics.map((topic, index) => (
              <button
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={`learning-tab-${index}`}
                key={topic.title}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-controls="learning-panel"
                tabIndex={activeIndex === index ? 0 : -1}
                onClick={() => selectTab(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                {topic.title}
              </button>
            ))}
          </div>

          <div
            id="learning-panel"
            key={activeTopic.title}
            className="learning__preview"
            role="tabpanel"
            aria-labelledby={`learning-tab-${activeIndex}`}
          >
            <div className="learning__media">
              <Image
                src={activeTopic.image}
                alt={activeTopic.alt}
                width={1200}
                height={750}
                sizes="(max-width: 700px) 100vw, 70vw"
              />
            </div>
            <div className="learning__copy">
              <h3>{activeTopic.title}</h3>
              <p>{activeTopic.description}</p>
            </div>
          </div>

          <div className="learning__progress" aria-hidden="true">
            <span
              style={{ transform: `translateX(${activeIndex * 100}%)` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
