"use client";

import type { MouseEvent } from "react";
import { flushSync } from "react-dom";

export type ThemeTransitionEffect =
  | "ripple"
  | "diagonal-curtain"
  | "venetian-blinds"
  | "horizon-sweep"
  | "artboard-push"
  | "split-shutter"
  | "pixel-mosaic"
  | "iris-diamond"
  | "spotlight-sweep"
  | "glitch-slice"
  | "book-page-turn";

interface ViewTransitionLike {
  ready: Promise<void>;
}

interface ViewTransitionDocument {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
}

const OVERLAY_ATTR = "data-theme-transition-overlay";

function applyThemeNow(
  nextTheme: "light" | "dark",
  setTheme: (theme: string) => void
): void {
  document.documentElement.classList.toggle("dark", nextTheme === "dark");
  document.documentElement.style.colorScheme = nextTheme;
  flushSync(() => {
    setTheme(nextTheme);
  });
}

function clearExistingOverlays(): void {
  document
    .querySelectorAll(`[${OVERLAY_ATTR}="true"]`)
    .forEach((node) => node.remove());
}

function createOverlayRoot(): HTMLDivElement {
  clearExistingOverlays();
  const overlay = document.createElement("div");
  overlay.setAttribute(OVERLAY_ATTR, "true");
  Object.assign(overlay.style, {
    position: "fixed",
    inset: "0",
    zIndex: "10000",
    pointerEvents: "none",
    overflow: "hidden",
  });
  document.body.appendChild(overlay);
  return overlay;
}

function getThemePalette(theme: "light" | "dark") {
  return theme === "dark"
    ? { bg: "#0E1012", accent: "#E08A66", border: "#25292D" }
    : { bg: "#F4F5F6", accent: "#B4532F", border: "#E1E4E7" };
}

function runRipple(
  nextTheme: "light" | "dark",
  setTheme: (theme: string) => void,
  doc: Document & ViewTransitionDocument,
  event?: MouseEvent<HTMLElement>
): void {
  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;

  if (event && (event.clientX !== 0 || event.clientY !== 0)) {
    x = event.clientX;
    y = event.clientY;
  } else if (event?.currentTarget) {
    const rect = event.currentTarget.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  }

  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const transition = doc.startViewTransition!(() =>
    applyThemeNow(nextTheme, setTheme)
  );

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 560,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    })
    .catch(() => {});
}

function runDiagonalCurtain(
  nextTheme: "light" | "dark",
  setTheme: (theme: string) => void,
  doc: Document & ViewTransitionDocument
): void {
  const toLight = nextTheme === "light";
  const accent = toLight ? "#B4532F" : "#E08A66";
  const duration = 720;
  const easing = "cubic-bezier(0.4, 0, 0.2, 1)";

  const transition = doc.startViewTransition!(() =>
    applyThemeNow(nextTheme, setTheme)
  );

  transition.ready
    .then(() => {
      const endClip = "polygon(-18% 0%, 118% 0%, 100% 100%, -36% 100%)";
      const startClip = toLight
        ? "polygon(118% 0%, 118% 0%, 100% 100%, 100% 100%)"
        : "polygon(-18% 0%, -18% 0%, -36% 100%, -36% 100%)";

      document.documentElement.animate(
        { clipPath: [startClip, endClip] },
        {
          duration,
          easing,
          pseudoElement: "::view-transition-new(root)",
        }
      );

      const overlay = createOverlayRoot();
      const slantPx = window.innerWidth * 0.18;
      const skewDeg = -(Math.atan2(slantPx, window.innerHeight) * 180) / Math.PI;
      const beam = document.createElement("div");
      Object.assign(beam.style, {
        position: "absolute",
        top: "0",
        bottom: "0",
        left: "0",
        width: "160px",
        marginLeft: "-80px",
        background: `linear-gradient(90deg, transparent 0%, ${accent}22 25%, ${accent}70 50%, ${accent}22 75%, transparent 100%)`,
        willChange: "transform, opacity",
      });
      overlay.appendChild(beam);

      const startX = toLight ? "109vw" : "-27vw";
      const endX = toLight ? "-27vw" : "109vw";
      const beamAnim = beam.animate(
        [
          {
            transform: `translate3d(${startX}, 0, 0) skewX(${skewDeg}deg)`,
            opacity: 0,
          },
          {
            transform: `translate3d(${toLight ? "96vw" : "-14vw"}, 0, 0) skewX(${skewDeg}deg)`,
            opacity: 0.75,
            offset: 0.12,
          },
          {
            transform: `translate3d(${toLight ? "-14vw" : "96vw"}, 0, 0) skewX(${skewDeg}deg)`,
            opacity: 0.65,
            offset: 0.88,
          },
          {
            transform: `translate3d(${endX}, 0, 0) skewX(${skewDeg}deg)`,
            opacity: 0,
          },
        ],
        {
          duration,
          easing,
          fill: "forwards",
        }
      );
      beamAnim.onfinish = () => overlay.remove();
    })
    .catch(() => clearExistingOverlays());
}

function runVenetianBlinds(
  nextTheme: "light" | "dark",
  setTheme: (theme: string) => void
): void {
  const prevTheme = nextTheme === "light" ? "dark" : "light";
  const oldPalette = getThemePalette(prevTheme);

  const overlay = createOverlayRoot();
  Object.assign(overlay.style, {
    display: "grid",
    gridTemplateColumns: "repeat(8, minmax(0, 1fr))",
  });

  const strips: HTMLDivElement[] = [];
  const count = 8;
  for (let i = 0; i < count; i++) {
    const strip = document.createElement("div");
    Object.assign(strip.style, {
      height: "100%",
      backgroundColor: oldPalette.bg,
      borderLeft: nextTheme === "light" ? `1px solid ${oldPalette.accent}55` : "none",
      borderRight: nextTheme === "dark" ? `1px solid ${oldPalette.accent}55` : "none",
      transformOrigin: nextTheme === "light" ? "left center" : "right center",
      willChange: "transform",
    });
    overlay.appendChild(strip);
    strips.push(strip);
  }

  applyThemeNow(nextTheme, setTheme);

  strips.forEach((strip, idx) => {
    const order = nextTheme === "light" ? idx : count - 1 - idx;
    const anim = strip.animate(
      [{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }],
      {
        duration: 420,
        delay: order * 45,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      }
    );
    if (order === count - 1) {
      anim.onfinish = () => overlay.remove();
    }
  });
}

function runHorizonSweep(
  nextTheme: "light" | "dark",
  setTheme: (theme: string) => void,
  doc: Document & ViewTransitionDocument
): void {
  const toLight = nextTheme === "light";
  const accent = toLight ? "#B4532F" : "#E08A66";

  const overlay = createOverlayRoot();
  const horizonGlow = document.createElement("div");
  Object.assign(horizonGlow.style, {
    position: "absolute",
    left: "0",
    right: "0",
    height: "64px",
    background: `linear-gradient(180deg, transparent 0%, ${accent}77 50%, transparent 100%)`,
    filter: "blur(8px)",
    willChange: "transform, opacity",
  });
  overlay.appendChild(horizonGlow);

  const transition = doc.startViewTransition!(() =>
    applyThemeNow(nextTheme, setTheme)
  );

  transition.ready
    .then(() => {
      document.documentElement.animate(
        toLight
          ? [
              { clipPath: "inset(100% 0% 0% 0%)", transform: "scale(0.985)" },
              { clipPath: "inset(0% 0% 0% 0%)", transform: "scale(1)" },
            ]
          : [
              { clipPath: "inset(0% 0% 100% 0%)", transform: "scale(1.015)" },
              { clipPath: "inset(0% 0% 0% 0%)", transform: "scale(1)" },
            ],
        {
          duration: 650,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );

      const glowAnim = horizonGlow.animate(
        [
          { transform: `translateY(${toLight ? "100vh" : "-60px"})`, opacity: 0.95 },
          { transform: `translateY(${toLight ? "-60px" : "100vh"})`, opacity: 0.2 },
        ],
        {
          duration: 650,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "forwards",
        }
      );
      glowAnim.onfinish = () => overlay.remove();
    })
    .catch(() => overlay.remove());
}

function runArtboardPush(
  nextTheme: "light" | "dark",
  setTheme: (theme: string) => void,
  doc: Document & ViewTransitionDocument
): void {
  const toLight = nextTheme === "light";
  const transition = doc.startViewTransition!(() =>
    applyThemeNow(nextTheme, setTheme)
  );

  transition.ready
    .then(() => {
      document.documentElement.animate(
        [
          { transform: "scale(1) translateX(0)", filter: "blur(0px)", opacity: 1 },
          {
            transform: toLight
              ? "scale(0.94) translateX(-4%)"
              : "scale(0.94) translateX(4%)",
            filter: "blur(4px)",
            opacity: 0.45,
          },
        ],
        {
          duration: 620,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-old(root)",
        }
      );

      document.documentElement.animate(
        [
          { transform: toLight ? "translateX(100%)" : "translateX(-100%)" },
          { transform: "translateX(0)" },
        ],
        {
          duration: 620,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    })
    .catch(() => {});
}

function runSplitShutter(
  nextTheme: "light" | "dark",
  setTheme: (theme: string) => void
): void {
  const prevTheme = nextTheme === "light" ? "dark" : "light";
  const oldPalette = getThemePalette(prevTheme);

  const overlay = createOverlayRoot();

  const leftPanel = document.createElement("div");
  Object.assign(leftPanel.style, {
    position: "absolute",
    top: "0",
    bottom: "0",
    left: "0",
    width: "50%",
    backgroundColor: oldPalette.bg,
    borderRight: `1px solid ${oldPalette.accent}66`,
    willChange: "transform",
  });

  const rightPanel = document.createElement("div");
  Object.assign(rightPanel.style, {
    position: "absolute",
    top: "0",
    bottom: "0",
    right: "0",
    width: "50%",
    backgroundColor: oldPalette.bg,
    borderLeft: `1px solid ${oldPalette.accent}66`,
    willChange: "transform",
  });

  const seam = document.createElement("div");
  Object.assign(seam.style, {
    position: "absolute",
    top: "0",
    bottom: "0",
    left: "calc(50% - 1px)",
    width: "2px",
    backgroundColor: oldPalette.accent,
    boxShadow: `0 0 18px 2px ${oldPalette.accent}`,
    willChange: "opacity, transform",
  });

  overlay.append(leftPanel, rightPanel, seam);
  applyThemeNow(nextTheme, setTheme);

  seam.animate(
    [
      { opacity: 0.4, transform: "scaleY(0.2)" },
      { opacity: 1, transform: "scaleY(1)" },
      { opacity: 0, transform: "scaleY(1)" },
    ],
    {
      duration: 240,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "forwards",
    }
  );

  const leftAnim = leftPanel.animate(
    [{ transform: "translateX(0)" }, { transform: "translateX(-100%)" }],
    {
      duration: 560,
      delay: 110,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "forwards",
    }
  );

  rightPanel.animate(
    [{ transform: "translateX(0)" }, { transform: "translateX(100%)" }],
    {
      duration: 560,
      delay: 110,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "forwards",
    }
  );

  leftAnim.onfinish = () => overlay.remove();
}

function runPixelMosaic(
  nextTheme: "light" | "dark",
  setTheme: (theme: string) => void,
  event?: MouseEvent<HTMLElement>
): void {
  const prevTheme = nextTheme === "light" ? "dark" : "light";
  const oldPalette = getThemePalette(prevTheme);

  const cols = 10;
  const rows = 6;

  let originX = window.innerWidth / 2;
  let originY = window.innerHeight / 2;
  if (event && (event.clientX !== 0 || event.clientY !== 0)) {
    originX = event.clientX;
    originY = event.clientY;
  } else if (event?.currentTarget) {
    const rect = event.currentTarget.getBoundingClientRect();
    originX = rect.left + rect.width / 2;
    originY = rect.top + rect.height / 2;
  }

  const overlay = createOverlayRoot();
  Object.assign(overlay.style, {
    display: "grid",
    gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
    gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
  });

  const cellW = window.innerWidth / cols;
  const cellH = window.innerHeight / rows;
  const maxDist =
    Math.hypot(
      Math.max(originX, window.innerWidth - originX),
      Math.max(originY, window.innerHeight - originY)
    ) || 1;

  const tiles: { el: HTMLDivElement; delay: number }[] = [];
  let maxDelay = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tile = document.createElement("div");
      Object.assign(tile.style, {
        backgroundColor: oldPalette.bg,
        border: `1px solid ${oldPalette.border}`,
        willChange: "transform, opacity",
      });
      overlay.appendChild(tile);

      const cx = (c + 0.5) * cellW;
      const cy = (r + 0.5) * cellH;
      const normDist = Math.hypot(cx - originX, cy - originY) / maxDist;
      const jitter = ((c * 7 + r * 13) % 5) * 16;
      const delay = Math.round(normDist * 290 + jitter);
      if (delay > maxDelay) maxDelay = delay;
      tiles.push({ el: tile, delay });
    }
  }

  applyThemeNow(nextTheme, setTheme);

  let cleanupAttached = false;
  for (const { el, delay } of tiles) {
    const anim = el.animate(
      [
        { transform: "scale(1) rotate(0deg)", opacity: 1 },
        { transform: "scale(0) rotate(12deg)", opacity: 0 },
      ],
      {
        duration: 360,
        delay,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      }
    );
    if (!cleanupAttached && delay === maxDelay) {
      cleanupAttached = true;
      anim.onfinish = () => overlay.remove();
    }
  }
}

function runIrisDiamond(
  nextTheme: "light" | "dark",
  setTheme: (theme: string) => void,
  doc: Document & ViewTransitionDocument
): void {
  const accent = nextTheme === "light" ? "#B4532F" : "#E08A66";

  const overlay = createOverlayRoot();
  const ring = document.createElement("div");
  Object.assign(ring.style, {
    position: "absolute",
    left: "50%",
    top: "50%",
    width: "65vmax",
    height: "65vmax",
    border: `2px solid ${accent}`,
    boxShadow: `0 0 24px ${accent}88`,
    transform: "translate(-50%, -50%) scale(0.05) rotate(45deg)",
    willChange: "transform, opacity",
  });
  overlay.appendChild(ring);

  const transition = doc.startViewTransition!(() =>
    applyThemeNow(nextTheme, setTheme)
  );

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)",
            "polygon(50% -75%, 175% 50%, 50% 175%, -75% 50%)",
          ],
        },
        {
          duration: 640,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );

      const ringAnim = ring.animate(
        [
          {
            transform: "translate(-50%, -50%) scale(0.05) rotate(45deg)",
            opacity: 1,
          },
          {
            transform: "translate(-50%, -50%) scale(2.2) rotate(225deg)",
            opacity: 0,
          },
        ],
        {
          duration: 640,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        }
      );
      ringAnim.onfinish = () => overlay.remove();
    })
    .catch(() => overlay.remove());
}

function runSpotlightSweep(
  nextTheme: "light" | "dark",
  setTheme: (theme: string) => void,
  doc: Document & ViewTransitionDocument
): void {
  const accent = nextTheme === "light" ? "#B4532F" : "#E08A66";

  const overlay = createOverlayRoot();
  const arm = document.createElement("div");
  Object.assign(arm.style, {
    position: "absolute",
    left: "50%",
    top: "calc(50% - 110vmax)",
    width: "4px",
    height: "110vmax",
    marginLeft: "-2px",
    background: `linear-gradient(180deg, transparent 0%, ${accent} 65%, ${accent} 100%)`,
    boxShadow: `0 0 22px 4px ${accent}88`,
    transformOrigin: "bottom center",
    willChange: "transform, opacity",
  });
  overlay.appendChild(arm);

  const transition = doc.startViewTransition!(() =>
    applyThemeNow(nextTheme, setTheme)
  );

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            "polygon(50% 50%, 50% -50%, 50% -50%, 50% -50%, 50% -50%, 50% -50%, 50% -50%, 50% -50%, 50% -50%, 50% -50%)",
            "polygon(50% 50%, 50% -50%, 150% -50%, 150% -50%, 150% -50%, 150% -50%, 150% -50%, 150% -50%, 150% -50%, 150% -50%)",
            "polygon(50% 50%, 50% -50%, 150% -50%, 150% 50%, 150% 50%, 150% 50%, 150% 50%, 150% 50%, 150% 50%, 150% 50%)",
            "polygon(50% 50%, 50% -50%, 150% -50%, 150% 50%, 150% 150%, 150% 150%, 150% 150%, 150% 150%, 150% 150%, 150% 150%)",
            "polygon(50% 50%, 50% -50%, 150% -50%, 150% 50%, 150% 150%, 50% 150%, 50% 150%, 50% 150%, 50% 150%, 50% 150%)",
            "polygon(50% 50%, 50% -50%, 150% -50%, 150% 50%, 150% 150%, 50% 150%, -50% 150%, -50% 150%, -50% 150%, -50% 150%)",
            "polygon(50% 50%, 50% -50%, 150% -50%, 150% 50%, 150% 150%, 50% 150%, -50% 150%, -50% 50%, -50% 50%, -50% 50%)",
            "polygon(50% 50%, 50% -50%, 150% -50%, 150% 50%, 150% 150%, 50% 150%, -50% 150%, -50% 50%, -50% -50%, -50% -50%)",
            "polygon(50% 50%, 50% -50%, 150% -50%, 150% 50%, 150% 150%, 50% 150%, -50% 150%, -50% 50%, -50% -50%, 50% -50%)",
          ],
        },
        {
          duration: 720,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );

      const armAnim = arm.animate(
        [
          { transform: "rotate(0deg)", opacity: 0.95 },
          { transform: "rotate(320deg)", opacity: 0.85, offset: 0.88 },
          { transform: "rotate(360deg)", opacity: 0 },
        ],
        {
          duration: 720,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        }
      );
      armAnim.onfinish = () => overlay.remove();
    })
    .catch(() => overlay.remove());
}

function runGlitchSlice(
  nextTheme: "light" | "dark",
  setTheme: (theme: string) => void
): void {
  const prevTheme = nextTheme === "light" ? "dark" : "light";
  const oldPalette = getThemePalette(prevTheme);

  const count = 7;
  const overlay = createOverlayRoot();
  Object.assign(overlay.style, {
    display: "grid",
    gridTemplateRows: `repeat(${count}, minmax(0, 1fr))`,
  });

  const slices: HTMLDivElement[] = [];
  for (let i = 0; i < count; i++) {
    const slice = document.createElement("div");
    Object.assign(slice.style, {
      width: "100%",
      height: "100%",
      backgroundColor: oldPalette.bg,
      borderTop: i % 2 === 0 ? `2px solid ${oldPalette.accent}99` : "none",
      borderBottom: i % 2 === 1 ? `2px solid ${oldPalette.accent}99` : "none",
      willChange: "transform, opacity",
    });
    overlay.appendChild(slice);
    slices.push(slice);
  }

  applyThemeNow(nextTheme, setTheme);

  slices.forEach((slice, i) => {
    const dir = i % 2 === 0 ? 1 : -1;
    const anim = slice.animate(
      [
        { transform: "translateX(0)", opacity: 1 },
        { transform: `translateX(${dir * 24}px)`, opacity: 1, offset: 0.25 },
        { transform: `translateX(${dir * -14}px)`, opacity: 0.85, offset: 0.5 },
        { transform: `translateX(${dir * 105}%)`, opacity: 0 },
      ],
      {
        duration: 460,
        delay: i * 32,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      }
    );
    if (i === count - 1) {
      anim.onfinish = () => overlay.remove();
    }
  });
}

function runBookPageTurn(
  nextTheme: "light" | "dark",
  setTheme: (theme: string) => void,
  doc: Document & ViewTransitionDocument
): void {
  const toLight = nextTheme === "light";

  const overlay = createOverlayRoot();
  const spineShadow = document.createElement("div");
  Object.assign(spineShadow.style, {
    position: "absolute",
    top: "0",
    bottom: "0",
    width: "96px",
    left: "0",
    background: toLight
      ? "linear-gradient(90deg, rgba(0,0,0,0.35), transparent)"
      : "linear-gradient(270deg, rgba(0,0,0,0.45), transparent)",
    willChange: "transform, opacity",
  });
  overlay.appendChild(spineShadow);

  const transition = doc.startViewTransition!(() =>
    applyThemeNow(nextTheme, setTheme)
  );

  transition.ready
    .then(() => {
      document.documentElement.animate(
        [{ filter: "brightness(1)" }, { filter: "brightness(0.75)" }],
        {
          duration: 680,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-old(root)",
        }
      );

      const pageOrigin = toLight ? "left center" : "right center";
      document.documentElement.animate(
        [
          {
            transformOrigin: pageOrigin,
            transform: `perspective(1400px) rotateY(${toLight ? "92deg" : "-92deg"})`,
            filter: "brightness(0.7)",
          },
          {
            transformOrigin: pageOrigin,
            transform: "perspective(1400px) rotateY(0deg)",
            filter: "brightness(1)",
          },
        ],
        {
          duration: 680,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );

      const shadowAnim = spineShadow.animate(
        [
          {
            transform: `translateX(${toLight ? "0vw" : "calc(100vw - 96px)"})`,
            opacity: 0.9,
          },
          {
            transform: `translateX(${toLight ? "100vw" : "-96px"})`,
            opacity: 0,
          },
        ],
        {
          duration: 680,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        }
      );
      shadowAnim.onfinish = () => overlay.remove();
    })
    .catch(() => overlay.remove());
}

/** Switches theme using the selected View Transition or DOM shutter/blind animation. */
export function toggleThemeWithTransition(
  nextTheme: "light" | "dark",
  setTheme: (theme: string) => void,
  event?: MouseEvent<HTMLElement>,
  effect: ThemeTransitionEffect = "diagonal-curtain"
): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    setTheme(nextTheme);
    return;
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    setTheme(nextTheme);
    return;
  }

  if (effect === "venetian-blinds") {
    runVenetianBlinds(nextTheme, setTheme);
    return;
  }

  if (effect === "split-shutter") {
    runSplitShutter(nextTheme, setTheme);
    return;
  }

  if (effect === "pixel-mosaic") {
    runPixelMosaic(nextTheme, setTheme, event);
    return;
  }

  if (effect === "glitch-slice") {
    runGlitchSlice(nextTheme, setTheme);
    return;
  }

  const doc = document as Document & ViewTransitionDocument;
  if (typeof doc.startViewTransition !== "function") {
    setTheme(nextTheme);
    return;
  }

  switch (effect) {
    case "diagonal-curtain":
      runDiagonalCurtain(nextTheme, setTheme, doc);
      return;
    case "horizon-sweep":
      runHorizonSweep(nextTheme, setTheme, doc);
      return;
    case "artboard-push":
      runArtboardPush(nextTheme, setTheme, doc);
      return;
    case "iris-diamond":
      runIrisDiamond(nextTheme, setTheme, doc);
      return;
    case "spotlight-sweep":
      runSpotlightSweep(nextTheme, setTheme, doc);
      return;
    case "book-page-turn":
      runBookPageTurn(nextTheme, setTheme, doc);
      return;
    case "ripple":
    default:
      runRipple(nextTheme, setTheme, doc, event);
  }
}
