import { useEffect, useRef } from "react";

import { siteConfig } from "@/lib/site-config";

/** An illustrated sign with a scroll-linked perspective and illuminated edges. */
export function SignScene() {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scene.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = node.getBoundingClientRect();
      const progress = reduced.matches
        ? 1
        : Math.min(
            1,
            Math.max(0, (window.innerHeight * 0.32 - bounds.top) / (window.innerHeight * 0.5)),
          );
      node.style.setProperty("--approach", String(progress));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={scene}
      className="sign-scene"
      role="img"
      aria-label="Illustration of an illuminated Skalaup dimensional sign in a design studio"
    >
      <div className="scene-grid" aria-hidden="true" />
      <div className="scene-floor" aria-hidden="true" />
      <div className="scene-top" aria-hidden="true">
        <span>SKALAUP STUDIO</span>
        <span>DESIGN STUDY / 01</span>
      </div>
      <svg className="sign-model" viewBox="0 0 640 420" aria-hidden="true">
        <defs>
          <linearGradient id="sign-front" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#476cec" />
            <stop offset=".5" stopColor="#2647bd" />
            <stop offset="1" stopColor="#172f91" />
          </linearGradient>
          <linearGradient id="sign-side" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#2749c2" />
            <stop offset="1" stopColor="#112568" />
          </linearGradient>
          <linearGradient id="sign-light" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#fff4c4" stopOpacity=".7" />
            <stop offset="1" stopColor="#fff4c4" stopOpacity="0" />
          </linearGradient>
          <filter id="sign-shadow" x="-40%" y="-60%" width="180%" height="220%">
            <feGaussianBlur stdDeviation="15" />
          </filter>
        </defs>
        <ellipse
          cx="321"
          cy="340"
          rx="230"
          ry="20"
          fill="#3655a5"
          opacity=".25"
          filter="url(#sign-shadow)"
        />
        <path d="M76 133 527 83 569 105 117 158Z" fill="#7293ff" />
        <path d="M527 83 569 105 569 254 527 232Z" fill="url(#sign-side)" />
        <path d="M76 133 527 83 527 232 76 283Z" fill="url(#sign-front)" />
        <path d="M80 137 523 88 523 228 80 279Z" fill="none" stroke="#a6baff" strokeOpacity=".55" />
        <path d="M77 283 527 232 569 254 118 306Z" fill="#213a9a" />
        <path d="M116 306 569 254 571 260 118 313Z" fill="#ffe6a3" className="sign-light-strip" />
        <path
          d="M118 313 570 261 611 337 81 395Z"
          fill="url(#sign-light)"
          className="sign-light-beam"
        />
        <g transform="translate(112 241) skewY(-6.3)">
          {[10, 8, 6, 4, 2].map((offset) => (
            <text
              key={offset}
              x={offset}
              y={offset}
              fontFamily="Arial, sans-serif"
              fontSize="77"
              fontWeight="700"
              letterSpacing="-5"
              fill="#142977"
            >
              {siteConfig.companyName}
            </text>
          ))}
          <text
            x="0"
            y="0"
            fontFamily="Arial, sans-serif"
            fontSize="77"
            fontWeight="700"
            letterSpacing="-5"
            fill="#fff7e3"
          >
            {siteConfig.companyName}
          </text>
        </g>
      </svg>
      <div className="scene-bottom" aria-hidden="true">
        <span className="scene-indicator" /> SCROLL TO EXPLORE DEPTH
      </div>
    </div>
  );
}
