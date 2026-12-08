"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FloatingShape } from "@/components/floating-shape";
import { socials } from "@/components/social-links";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ribbonPhrase =
  "Frontend Developer / Next.js / WordPress / Shopify / AI Agents / Let's build something great together / ";
const ribbonText = ribbonPhrase.repeat(2);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const ribbonTrackRef = useRef<SVGGElement>(null);
  const ribbonTextRef = useRef<SVGTextElement>(null);
  const ribbonCloneRef = useRef<SVGTextElement>(null);
  const smileyRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const footer = footerRef.current;
      if (
        !footer ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const coloredLayers = gsap.utils.toArray<HTMLElement>(
        ".footer__wordmark-layer--color",
      );

      const wordmarkTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: wordmarkRef.current,
          start: "top 92%",
          end: "top 45%",
          scrub: 0.6,
        },
      });

      wordmarkTimeline
        .fromTo(
          ".footer__wordmark-layer--amber",
          { y: 90, x: -20, opacity: 0 },
          { y: 0, x: 0, opacity: 1, duration: 0.7, ease: "none" },
          0,
        )
        .fromTo(
          ".footer__wordmark-layer--mint",
          { y: 120, x: 18, opacity: 0 },
          { y: 0, x: 0, opacity: 1, duration: 0.7, ease: "none" },
          0.08,
        )
        .fromTo(
          ".footer__wordmark-layer--lilac",
          { y: 150, x: -10, opacity: 0 },
          { y: 0, x: 0, opacity: 1, duration: 0.7, ease: "none" },
          0.16,
        )
        .fromTo(
          ".footer__wordmark-layer--main",
          { y: 180, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "none" },
          0.2,
        )
        .to(coloredLayers, { opacity: 0, duration: 0.2, ease: "none" }, 0.8);

      let ribbonTween: gsap.core.Tween | undefined;
      const track = ribbonTrackRef.current;
      const text = ribbonTextRef.current;
      const clone = ribbonCloneRef.current;

      if (track && text && clone) {
        const textLength = text.getComputedTextLength();
        if (textLength > 0) {
          gsap.set(clone, { x: textLength, opacity: 1 });
          ribbonTween = gsap.to(track, {
            x: -textLength,
            duration: 24,
            repeat: -1,
            ease: "none",
            paused: true,
          });
        }
      }

      const smileyTween = gsap.to(smileyRef.current, {
        y: 14,
        rotation: 8,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        paused: true,
      });

      ScrollTrigger.create({
        trigger: footer,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          if (self.isActive) {
            ribbonTween?.play();
            smileyTween.play();
          } else {
            ribbonTween?.pause();
            smileyTween.pause();
          }
        },
      });
    },
    { scope: footerRef },
  );

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="footer"
      aria-labelledby="footer-title"
    >
      <div className="container footer__top">
        <h2 id="footer-title" className="section-heading">
          Connect With Me
        </h2>
        <ul className="footer__links">
          {socials.map((social) => (
            <li key={social.name}>
              <a href={social.href} target="_blank" rel="noreferrer">
                {social.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="footer__wordmark-stage">
        <div
          ref={wordmarkRef}
          className="footer__wordmark"
          role="img"
          aria-label="AWAIS"
        >
          <span
            className="footer__wordmark-layer footer__wordmark-layer--color footer__wordmark-layer--amber"
            aria-hidden="true"
          >
            AWAIS
          </span>
          <span
            className="footer__wordmark-layer footer__wordmark-layer--color footer__wordmark-layer--mint"
            aria-hidden="true"
          >
            AWAIS
          </span>
          <span
            className="footer__wordmark-layer footer__wordmark-layer--color footer__wordmark-layer--lilac"
            aria-hidden="true"
          >
            AWAIS
          </span>
          <span className="footer__wordmark-layer footer__wordmark-layer--main" aria-hidden="true">
            AWAIS
          </span>
        </div>

        <div className="footer__ribbon" aria-hidden="true">
          <svg viewBox="0 0 1200 220">
            <defs>
              <path
                id="footer-ribbon-path"
                d="M-100 142C190 12 382 216 650 126C890 47 1062 56 1300 112"
              />
            </defs>
            <use
              href="#footer-ribbon-path"
              fill="none"
              stroke="var(--mint)"
              strokeWidth="54"
            />
            <g ref={ribbonTrackRef}>
              <text ref={ribbonTextRef} className="footer__ribbon-text">
                <textPath href="#footer-ribbon-path" startOffset="0">
                  {ribbonText}
                </textPath>
              </text>
              <text
                ref={ribbonCloneRef}
                className="footer__ribbon-text footer__ribbon-text--clone"
                opacity="0"
              >
                <textPath href="#footer-ribbon-path" startOffset="0">
                  {ribbonText}
                </textPath>
              </text>
            </g>
          </svg>
        </div>

        <div ref={smileyRef} className="footer__smiley" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <defs>
              <radialGradient id="footer-smiley-gradient" cx="30%" cy="22%" r="80%">
                <stop offset="0%" stopColor="#ffe1ed" />
                <stop offset="52%" stopColor="var(--pink)" />
                <stop offset="100%" stopColor="#965575" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="45" fill="url(#footer-smiley-gradient)" />
            <circle cx="37" cy="42" r="3" fill="var(--ink)" />
            <circle cx="63" cy="42" r="3" fill="var(--ink)" />
            <path
              d="M33 57C38 67 46 71 51 71C58 71 65 66 68 57"
              fill="none"
              stroke="var(--ink)"
              strokeLinecap="round"
              strokeWidth="3"
            />
          </svg>
        </div>

        <FloatingShape
          type="plus"
          color="amber"
          className="footer__plus"
        />
      </div>

      <div className="container footer__bottom">
        <p>© 2026 Awais Khan.</p>
      </div>
    </footer>
  );
}
