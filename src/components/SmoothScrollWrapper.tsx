"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { GlobalSpotlight } from "./MagicBento";

export default function SmoothScrollWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Initialize smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // 2. Setup GSAP Scroll Animations
    gsap.registerPlugin(ScrollTrigger);
    let ctx: gsap.Context;

    // Small delay to ensure DOM is fully rendered
    const timeoutId = setTimeout(() => {
      ctx = gsap.context(() => {
        const animElements = document.querySelectorAll(".scroll-anim");

        animElements.forEach((el) => {
          gsap.fromTo(
            el,
            {
              opacity: 0,
              y: 50,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 85%", // Trigger when element is 85% down the viewport
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      }, containerRef);
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="bento-section">
      <GlobalSpotlight
        gridRef={containerRef}
        enabled={true}
        spotlightRadius={500}
        glowColor="212, 175, 55"
      />
      {children}
    </div>
  );
}
