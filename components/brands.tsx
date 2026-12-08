"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FloatingShape } from "@/components/floating-shape";
import gulHijabImage from "@/public/images/gul-e-hijab.jpg";
import alphaZafraniImage from "@/public/images/alpha-zafrani.jpg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Brands() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const firstPanelRef = useRef<HTMLDivElement>(null);
  const secondPanelRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: frameRef.current,
          start: "top 88%",
          end: "bottom 35%",
          scrub: 0.6,
        },
      });

      timeline
        .fromTo(
          frameRef.current,
          { scale: 0.85 },
          { scale: 1, duration: 0.45, ease: "none" },
          0,
        )
        .to(
          firstPanelRef.current,
          { opacity: 0, duration: 0.25, ease: "none" },
          0.58,
        )
        .fromTo(
          secondPanelRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: "none" },
          0.58,
        );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="brands"
      className="brands section-dark"
      aria-labelledby="brands-title"
    >
      <div className="container">
        <div className="brands__heading-row">
          <h2 id="brands-title" className="section-heading">
            Brands &amp; Ventures
          </h2>
          <p className="brands__names">Gul-e-Hijab and Alphazafrani</p>
        </div>

        <div className="brands__frame-wrap">
          <FloatingShape
            type="knot"
            color="mint"
            className="brands__shape"
          />
          <div ref={frameRef} className="brands__frame">
            <div
              ref={firstPanelRef}
              className="brands__panel brands__panel--gul"
            >
              <Image
                src={gulHijabImage}
                alt="Gul-e-Hijab scarves in different colors and prints"
                fill
                sizes="(max-width: 1120px) calc(100vw - 40px), 1120px"
                className="brands__panel-image"
              />
              <div className="brands__panel-copy">
                <h3>Gul-e-Hijab</h3>
                <p>Scarves for girls and ladies.</p>
              </div>
            </div>
            <div
              ref={secondPanelRef}
              className="brands__panel brands__panel--alpha"
            >
              <Image
                src={alphaZafraniImage}
                alt="Alphazafrani skincare night cream jars with saffron flowers"
                fill
                sizes="(max-width: 1120px) calc(100vw - 40px), 1120px"
                className="brands__panel-image"
              />
              <div className="brands__panel-copy">
                <h3>Alphazafrani</h3>
                <p>Night cream.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="brands__footer">
          <p>Alongside development, I work with and lead small-level brands.</p>
          <a className="button button--lilac" href="#contact">
            Connect With Me
          </a>
        </div>
      </div>
    </section>
  );
}
