"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shape } from "@/components/shape";
import orbit1 from "@/public/images/orbit-1.jpg";
import orbit2 from "@/public/images/orbit-2.jpg";
import orbit3 from "@/public/images/orbit-3.jpg";
import orbit4 from "@/public/images/orbit-4.jpg";
import orbit5 from "@/public/images/orbit-5.jpg";
import orbit6 from "@/public/images/orbit-6.jpg";
import orbit7 from "@/public/images/orbit-7.jpg";
import orbit8 from "@/public/images/orbit-8.jpg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const roles = ["Aspiring Fullstack Developer", "AI Agent Builder"];
const pills = ["Next.js", "WordPress", "Shopify", "Bootstrap", "JavaScript"];
const cards = [
  { src: orbit1, alt: "Colorful code on a developer screen" },
  { src: orbit2, alt: "Laptop keyboard and code on screen" },
  { src: orbit3, alt: "Code editor on a laptop" },
  { src: orbit4, alt: "Football players on a floodlit field" },
  { src: orbit5, alt: "Historical courtyard with arches" },
  { src: orbit6, alt: "Photography book beside a camera" },
  { src: orbit7, alt: "Video editing timeline on a screen" },
  { src: orbit8, alt: "Three-dimensional market bar chart" },
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const shapeFloatRef = useRef<HTMLDivElement>(null);
  const shapeScrollRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const hero = heroRef.current;
      const orbit = orbitRef.current;
      if (!hero || !orbit) return;

      const cardElements = gsap.utils.toArray<HTMLElement>(".hero__card");
      const pillElements = gsap.utils.toArray<HTMLElement>(".hero__pill");
      const allItems = [...cardElements, ...pillElements];
      const cardSetters = cardElements.map((element) => ({
        element,
        x: gsap.quickSetter(element, "x", "px"),
        y: gsap.quickSetter(element, "y", "px"),
      }));
      const pillSetters = pillElements.map((element) => ({
        element,
        x: gsap.quickSetter(element, "x", "px"),
        y: gsap.quickSetter(element, "y", "px"),
      }));

      gsap.set(allItems, {
        left: "50%",
        top: "50%",
        xPercent: -50,
        yPercent: -50,
      });

      let rotation = 0;
      let scrollBoost = 0;
      let radiusX = 0;
      let radiusY = 0;
      let isMobile = false;
      let isVisible = true;
      let visibleCards: typeof cardSetters = [];
      let visiblePills: typeof pillSetters = [];

      const measure = () => {
        isMobile = window.matchMedia("(max-width: 700px)").matches;
        radiusX = isMobile
          ? Math.min(orbit.clientWidth * 0.46, 250)
          : Math.min(orbit.clientWidth * 0.41, 570);
        radiusY = orbit.clientHeight * (isMobile ? 0.4 : 0.37);
        visibleCards = cardSetters.filter(
          ({ element }) => getComputedStyle(element).display !== "none",
        );
        visiblePills = pillSetters.filter(
          ({ element }) => getComputedStyle(element).display !== "none",
        );
      };

      const placeGroup = (
        group: typeof cardSetters,
        angleOffset: number,
        radiusScale: number,
      ) => {
        group.forEach(({ x, y }, index) => {
          const angle =
            rotation +
            angleOffset +
            (index / group.length) * Math.PI * 2;
          x(Math.cos(angle) * radiusX * radiusScale);
          y(Math.sin(angle) * radiusY * radiusScale);
        });
      };

      const renderOrbit = () => {
        placeGroup(visibleCards, -Math.PI * 0.58, 1);
        placeGroup(visiblePills, -Math.PI * 0.45, isMobile ? 1 : 0.88);
      };

      measure();
      renderOrbit();
      window.addEventListener("resize", measure);
      window.addEventListener("resize", renderOrbit);

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reducedMotion) {
        return () => {
          window.removeEventListener("resize", measure);
          window.removeEventListener("resize", renderOrbit);
        };
      }

      const rolesElements = gsap.utils.toArray<HTMLElement>(".hero__role");
      gsap.set(rolesElements, { yPercent: 140, opacity: 0 });
      gsap.set(rolesElements[0], { yPercent: 0, opacity: 1 });

      const rolesTimeline = gsap.timeline({ repeat: -1 });
      rolesElements.forEach((role, index) => {
        const nextRole = rolesElements[(index + 1) % rolesElements.length];
        rolesTimeline
          .to({}, { duration: 2.2 })
          .to(role, {
            yPercent: -140,
            opacity: 0.14,
            duration: 0.65,
            ease: "power2.inOut",
          })
          .to(
            nextRole,
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.65,
              ease: "power2.inOut",
            },
            "<",
          )
          .set(role, { yPercent: 140, opacity: 0 });
      });
      rolesTimeline.pause();

      const floatTween = gsap.to(shapeFloatRef.current, {
        y: 14,
        rotation: 7,
        duration: 7.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        paused: true,
      });

      gsap.to(shapeScrollRef.current, {
        rotation: 32,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(introRef.current, {
        yPercent: -22,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "+=600",
          scrub: true,
        },
      });

      ScrollTrigger.create({
        trigger: hero,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          scrollBoost = Math.min(9, Math.abs(self.getVelocity()) / 650);
        },
      });

      const tick = (_time: number, deltaTime: number) => {
        if (!isVisible) return;

        const frameRatio = deltaTime / (1000 / 60);
        rotation +=
          (Math.PI * 2 * deltaTime * (1 + scrollBoost)) / 60000;
        scrollBoost *= Math.pow(0.92, frameRatio);
        renderOrbit();
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            rolesTimeline.play();
            floatTween.play();
          } else {
            rolesTimeline.pause();
            floatTween.pause();
          }
        },
        { rootMargin: "100px" },
      );

      observer.observe(hero);
      gsap.ticker.add(tick);

      return () => {
        observer.disconnect();
        gsap.ticker.remove(tick);
        window.removeEventListener("resize", measure);
        window.removeEventListener("resize", renderOrbit);
      };
    },
    { scope: heroRef },
  );

  return (
    <section ref={heroRef} className="hero" aria-labelledby="hero-title">
      <div ref={introRef} className="hero__intro container">
        <p className="hero__eyebrow">
          <span className="sr-only">
            Frontend Developer | Aspiring Fullstack Developer | AI Agent Builder
          </span>
          <span className="hero__eyebrow-visual" aria-hidden="true">
            <span>Frontend Developer&nbsp; |&nbsp;</span>
            <span className="hero__role-window">
              {roles.map((role) => (
                <span className="hero__role" key={role}>
                  {role}
                </span>
              ))}
            </span>
          </span>
        </p>

        <div className="hero__title-wrap">
          <div ref={shapeScrollRef} className="hero__shape">
            <div ref={shapeFloatRef} className="hero__shape-float">
              <Shape type="clover" color="mint" />
            </div>
          </div>
          <h1 id="hero-title" className="hero__title">
            <span>Awais</span>
            <span>Khan</span>
          </h1>
        </div>
      </div>

      <div ref={orbitRef} className="hero__orbit">
        <div className="hero__rings" aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => (
            <span key={index} />
          ))}
        </div>

        <div className="hero__center">
          <h2 className="hero__center-headline">
            <span>Hi, I&apos;m Awais Khan.</span> I build fast, beautiful websites
            and the AI-powered apps of tomorrow.
          </h2>
          <p className="hero__center-subline">
            Frontend Developer. Aspiring Fullstack &amp; AI Agent builder.
            Learning, creating and growing every day.
          </p>
        </div>

        <div className="hero__items">
          {cards.map((card, index) => (
            <figure
              className={`hero__card${index >= 5 ? " hero__card--extra" : ""}`}
              key={card.alt}
            >
              <Image
                src={card.src}
                alt={card.alt}
                width={600}
                height={750}
                sizes="(max-width: 700px) 84px, 150px"
                priority={index < 2}
              />
            </figure>
          ))}

          {pills.map((pill, index) => (
            <span
              className={`hero__pill${index >= 3 ? " hero__pill--extra" : ""}`}
              key={pill}
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
