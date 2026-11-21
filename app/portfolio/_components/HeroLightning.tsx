"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";

// Big-strike settings — tweak these values here.
const STRIKE_INTERVAL_MS = 3000;
const STRIKE_DURATION_MS = 200;
const STRIKE_FADE_MS = 450;
const STRIKE_SIZE = 1.16;
const STRIKE_BRIGHTNESS = 1.8;
const STRIKE_FLASH_OPACITY = 0.16;

export function HeroLightning() {
  const reduceMotion = useReducedMotion();
  const [striking, setStriking] = useState(false);
  const endTimer = useRef<number | null>(null);

  useEffect(() => {
    if (reduceMotion) return;

    const total = STRIKE_DURATION_MS + STRIKE_FADE_MS;
    const interval = window.setInterval(() => {
      setStriking(true);
      if (endTimer.current) window.clearTimeout(endTimer.current);
      endTimer.current = window.setTimeout(() => setStriking(false), total);
    }, STRIKE_INTERVAL_MS);

    return () => {
      window.clearInterval(interval);
      if (endTimer.current) window.clearTimeout(endTimer.current);
    };
  }, [reduceMotion]);

  const strikeVars = {
    "--pf-strike-duration": `${STRIKE_DURATION_MS}ms`,
    "--pf-strike-fade": `${STRIKE_FADE_MS}ms`,
    "--pf-strike-size": STRIKE_SIZE,
    "--pf-strike-brightness": STRIKE_BRIGHTNESS,
    "--pf-strike-flash": STRIKE_FLASH_OPACITY,
  } as CSSProperties;

  return (
    <div
      className={`pf-lightning-root${striking && !reduceMotion ? " pf-lightning-striking" : ""}`}
      style={strikeVars}
      aria-hidden="true"
    >
      <div className="pf-lightning-flash" />
      <div className="pf-lightning">
      <svg
        className="pf-bolt pf-bolt-a absolute -top-28 -end-24 h-[78%] w-[58%] rotate-[18deg]"
        viewBox="0 0 240 400"
        fill="none"
      >
        <defs>
          <linearGradient id="pf-bolt-grad-a" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0" />
            <stop offset="28%" stopColor="#93c5fd" />
            <stop offset="72%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
          </linearGradient>
          <filter id="pf-bolt-blur-a" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        <path
          d="M196 -10 L170 62 L189 70 L152 148 L171 155 L128 246 L145 252 L112 330"
          stroke="#3b82f6"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.35"
          filter="url(#pf-bolt-blur-a)"
        />
        <path
          d="M196 -10 L170 62 L189 70 L152 148 L171 155 L128 246 L145 252 L112 330"
          stroke="url(#pf-bolt-grad-a)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M196 -10 L170 62 L189 70 L152 148 L171 155 L128 246 L145 252 L112 330"
          stroke="#e0f2fe"
          strokeWidth="0.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        />
        <path
          d="M171 155 L205 178 L188 185 L214 214"
          stroke="#93c5fd"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.75"
        />
        <path
          d="M145 252 L174 268 L160 275 L184 300"
          stroke="#60a5fa"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.55"
        />
      </svg>

      <svg
        className="pf-bolt pf-bolt-b absolute -bottom-24 -start-20 h-[66%] w-[54%] -rotate-[14deg]"
        viewBox="0 0 220 380"
        fill="none"
      >
        <defs>
          <linearGradient id="pf-bolt-grad-b" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0" />
            <stop offset="30%" stopColor="#60a5fa" />
            <stop offset="75%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1e40af" stopOpacity="0" />
          </linearGradient>
          <filter id="pf-bolt-blur-b" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        <path
          d="M28 40 L54 112 L36 122 L74 196 L56 205 L96 286 L78 296 L114 360"
          stroke="#2563eb"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.3"
          filter="url(#pf-bolt-blur-b)"
        />
        <path
          d="M28 40 L54 112 L36 122 L74 196 L56 205 L96 286 L78 296 L114 360"
          stroke="url(#pf-bolt-grad-b)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M28 40 L54 112 L36 122 L74 196 L56 205 L96 286 L78 296 L114 360"
          stroke="#e0f2fe"
          strokeWidth="0.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />
        <path
          d="M56 205 L20 226 L36 234 L8 268"
          stroke="#93c5fd"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />
        <path
          d="M96 286 L128 304 L114 311 L138 336"
          stroke="#60a5fa"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.5"
        />
      </svg>
      </div>
    </div>
  );
}
