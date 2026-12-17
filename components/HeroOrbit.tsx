
"use client";

import { useEffect, useRef } from "react";
import {
  Atom,
  FlaskConical,
  Sigma,
  Dna,
  Cpu,
  HeartPulse,
  Users,
  ClipboardCheck,
  Award,
  MessageCircle,
  Video,
  BarChart3,
  GraduationCap,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

type Item = {
  label: string;
  icon: LucideIcon;
  tone: string;
  iconColor: string;
};

type Ring = {
  R: number;
  dur: number;
  dir: 1 | -1;
  offset: number;
  items: Item[];
};

/* ---------- BRAND COLORS ---------- */

const NAVY = "#134883";
const GOLD = "#F2CF00";
const BLUE = "#2B659D";
const DEEP_BLUE = "#0D3564";

/* ---------- DESIGN SETTINGS ---------- */

const W = 640;
const H = 460;
const TILE = 68;
const TILT0 = (55 * Math.PI) / 180;
const R0 = 132;
const STEP = 66;

const rings: Ring[] = [
  {
    R: R0,
    dur: 36,
    dir: 1,
    offset: 15,
    items: [
      {
        label: "Physics",
        icon: Atom,
        tone: "bg-blue-50",
        iconColor: "text-[#134883]",
      },
      {
        label: "Chemistry",
        icon: FlaskConical,
        tone: "bg-yellow-50",
        iconColor: "text-[#B59600]",
      },
      {
        label: "Mathematics",
        icon: Sigma,
        tone: "bg-blue-50",
        iconColor: "text-[#134883]",
      },
      {
        label: "Biology",
        icon: Dna,
        tone: "bg-yellow-50",
        iconColor: "text-[#B59600]",
      },
    ],
  },
  {
    R: R0 + STEP,
    dur: 48,
    dir: -1,
    offset: 45,
    items: [
      {
        label: "JEE",
        icon: Cpu,
        tone: "bg-blue-50",
        iconColor: "text-[#134883]",
      },
      {
        label: "NEET",
        icon: HeartPulse,
        tone: "bg-yellow-50",
        iconColor: "text-[#B59600]",
      },
      {
        label: "Mentorship",
        icon: Users,
        tone: "bg-blue-50",
        iconColor: "text-[#134883]",
      },
      {
        label: "Live Classes",
        icon: Video,
        tone: "bg-yellow-50",
        iconColor: "text-[#B59600]",
      },
    ],
  },
  {
    R: R0 + STEP * 2,
    dur: 64,
    dir: 1,
    offset: 75,
    items: [
      {
        label: "Tests",
        icon: ClipboardCheck,
        tone: "bg-blue-50",
        iconColor: "text-[#134883]",
      },
      {
        label: "Scholarship",
        icon: Award,
        tone: "bg-yellow-50",
        iconColor: "text-[#B59600]",
      },
      {
        label: "Doubts",
        icon: MessageCircle,
        tone: "bg-blue-50",
        iconColor: "text-[#134883]",
      },
      {
        label: "Analytics",
        icon: BarChart3,
        tone: "bg-yellow-50",
        iconColor: "text-[#B59600]",
      },
    ],
  },
];

// First flat tile index of each ring
const starts = rings.map((_, i) =>
  rings.slice(0, i).reduce((n, r) => n + r.items.length, 0)
);

const dots = [
  [8, 22],
  [18, 78],
  [30, 12],
  [44, 90],
  [62, 8],
  [74, 84],
  [88, 30],
  [92, 66],
  [14, 48],
  [80, 50],
  [52, 4],
  [36, 70],
];

/* ============================ COMPONENT ============================ */

export default function HeroOrbit() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current!;
    const stage = stageRef.current!;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let raf = 0;
    let last = performance.now();
    let visible = true;

    const angles = rings.map((r) => r.offset);

    let speed = 1;
    let targetSpeed = 1;

    let tilt = TILT0;
    let tiltTarget = TILT0;

    let spin = 0;
    let spinVel = 0;

    let dragging = false;
    let lastX = 0;
    let lastT = 0;

    /* Fit design box to container */

    const fit = () => {
      const { width, height } = root.getBoundingClientRect();

      const s = Math.min(width / W, height / H, 1.15);

      stage.style.transform = `translate(-50%,-50%) scale(${s})`;
    };

    fit();

    const ro = new ResizeObserver(fit);
    ro.observe(root);

    /* Pause when off screen */

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });

    io.observe(root);

    /* Pointer: hover = slow down + camera tilt, drag = spin */

    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();

      if (e.pointerType === "mouse") {
        const py = (e.clientY - r.top) / r.height - 0.5;

        tiltTarget = TILT0 - py * 0.28;
      }

      if (dragging) {
        const now = performance.now();

        const dx = e.clientX - lastX;
        const dtm = Math.max((now - lastT) / 1000, 0.008);

        spin += dx * 0.35;

        spinVel = Math.max(
          -500,
          Math.min(500, (dx * 0.35) / dtm)
        );

        lastX = e.clientX;
        lastT = now;
      }
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastT = performance.now();

      root.setPointerCapture(e.pointerId);
      root.style.cursor = "grabbing";
    };

    const onUp = () => {
      dragging = false;
      root.style.cursor = "grab";
    };

    const onEnter = () => {
      targetSpeed = 0.25;
    };

    const onLeave = () => {
      targetSpeed = 1;
      tiltTarget = TILT0;
    };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);
    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);

    /* Main animation loop */

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);

      if (!visible) {
        last = now;
        return;
      }

      const dt = Math.min((now - last) / 1000, 0.05);

      last = now;

      speed += (targetSpeed - speed) * Math.min(1, dt * 4);
      tilt += (tiltTarget - tilt) * Math.min(1, dt * 5);

      if (!dragging) {
        spinVel *= Math.pow(0.04, dt);
      }

      spin += spinVel * dt;

      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      rings.forEach((ring, ri) => {
        if (!reduce) {
          angles[ri] +=
            (360 / ring.dur) * ring.dir * dt * speed;
        }

        const ringEl = ringRefs.current[ri];

        if (ringEl) {
          ringEl.style.height = `${ring.R * 2 * cosT}px`;
          ringEl.style.top = `${-ring.R * cosT}px`;
        }

        const n = ring.items.length;

        for (let i = 0; i < n; i++) {
          const el = tileRefs.current[starts[ri] + i];

          if (!el) continue;

          const a =
            ((angles[ri] + spin + (360 / n) * i) * Math.PI) / 180;

          const x = ring.R * Math.cos(a);
          const zp = ring.R * Math.sin(a);

          const y = zp * cosT;

          const t = (Math.sin(a) * sinT + 1) / 2;

          const s = 0.74 + 0.26 * t;

          el.style.transform = `translate3d(${x}px,${y}px,0) scale(${s})`;
          el.style.opacity = String(0.5 + 0.5 * t);
          el.style.zIndex = String(1000 + Math.round(zp));
        }
      });
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);

      ro.disconnect();
      io.disconnect();

      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative h-[360px] w-full cursor-grab select-none overflow-hidden [touch-action:pan-y] sm:h-[440px] lg:h-[520px]"
      aria-label="Animated overview of TESLA subjects and programmes"
      role="img"
    >
      <style>{`
        .ho-ticks {
          animation: ho-tick 40s linear infinite;
        }

        @keyframes ho-tick {
          to { transform: rotate(360deg); }
        }

        .ho-pulse {
          animation: ho-pulse 4s ease-in-out infinite;
        }

        @keyframes ho-pulse {
          0%,100% { transform: scale(1); opacity: .85; }
          50% { transform: scale(1.08); opacity: 1; }
        }

        .ho-bob {
          animation: ho-bob 5s ease-in-out infinite;
        }

        @keyframes ho-bob {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }

        .ho-twinkle {
          animation: ho-twinkle 3.5s ease-in-out infinite;
        }

        @keyframes ho-twinkle {
          0%,100% { opacity: .15; }
          50% { opacity: .8; }
        }

        @media (prefers-reduced-motion: reduce) {
          .ho-ticks,
          .ho-pulse,
          .ho-bob,
          .ho-twinkle {
            animation: none !important;
          }
        }
      `}</style>

      {/* Background glow */}

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(19,72,131,0.16)_0%,rgba(242,207,0,0.10)_40%,transparent_70%)]" />

      {/* Sparkles */}

      {dots.map(([x, y], i) => (
        <span
          key={i}
          aria-hidden
          className="ho-twinkle absolute h-1 w-1 rounded-full bg-[#F2CF00]"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            animationDelay: `${(i % 6) * 0.5}s`,
          }}
        />
      ))}

      {/* Stage */}

      <div
        ref={stageRef}
        className="absolute left-1/2 top-1/2"
        style={{ width: W, height: H }}
      >
        {/* Orbit centre anchor */}

        <div className="absolute left-1/2 top-1/2 h-0 w-0">

          {/* Floor shadow */}

          <div className="pointer-events-none absolute -left-[120px] top-[14px] h-[120px] w-[240px] rounded-full bg-[radial-gradient(ellipse,rgba(19,72,131,0.20)_0%,transparent_70%)] blur-md" />

          {/* Ring lines */}

          {rings.map((ring, ri) => (
            <div
              key={ri}
              ref={(el) => {
                ringRefs.current[ri] = el;
              }}
              className="pointer-events-none absolute rounded-full border border-[#134883]/25 bg-[#F2CF00]/[0.035]"
              style={{
                width: ring.R * 2,
                left: -ring.R,
                height: ring.R * 2 * Math.cos(TILT0),
                top: -ring.R * Math.cos(TILT0),
              }}
            />
          ))}

          {/* Orbit tiles */}

          {rings.map((ring, ri) =>
            ring.items.map((item, i) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  ref={(el) => {
                    tileRefs.current[starts[ri] + i] = el;
                  }}
                  className="absolute will-change-transform"
                  style={{
                    width: TILE,
                    height: TILE,
                    left: -TILE / 2,
                    top: -TILE / 2,
                  }}
                >
                  <div
                    className={`flex items-center justify-center rounded-[22px] border border-white/90 backdrop-blur ${item.tone} shadow-[0_16px_32px_-12px_rgba(19,72,131,0.20),inset_0_1px_0_rgba(255,255,255,0.95)]`}
                    style={{ width: TILE, height: TILE }}
                  >
                    <Icon
                      size={28}
                      strokeWidth={1.75}
                      className={item.iconColor}
                    />
                  </div>

                  <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold leading-4 tracking-tight text-[#134883] shadow-sm ring-1 ring-[#134883]/10 backdrop-blur">
                    {item.label}
                  </span>
                </div>
              );
            })
          )}

          {/* CENTRE TESLA BLUE AND GOLD 3D ORB */}

          <div
            className="absolute -left-[78px] -top-[78px] h-[156px] w-[156px]"
            style={{ zIndex: 1000 }}
          >
            {/* Rotating circular details */}

            <div
              className="ho-ticks pointer-events-none absolute -inset-7 rounded-full"
              style={{
                background:
                  "repeating-conic-gradient(from 0deg, rgba(242,207,0,.85) 0 1.4deg, transparent 1.4deg 6deg)",
                WebkitMaskImage:
                  "radial-gradient(circle, transparent 66%, #000 67%, #000 76%, transparent 77%)",
                maskImage:
                  "radial-gradient(circle, transparent 66%, #000 67%, #000 76%, transparent 77%)",
              }}
            />

            {/* Gold and blue glow */}

            <div className="ho-pulse pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(242,207,0,0.38)_0%,rgba(19,72,131,0.15)_45%,transparent_70%)] blur-xl" />

            {/* Main 3D sphere */}

            <div className="ho-bob relative h-full w-full rounded-full bg-[radial-gradient(circle_at_32%_26%,#FFFFFF_0%,#FFF3A6_18%,#F2CF00_42%,#D6A900_70%,#A87900_100%)] shadow-[0_30px_70px_-15px_rgba(214,169,0,0.55),inset_-14px_-18px_34px_rgba(130,90,0,0.35),inset_10px_12px_26px_rgba(255,255,255,0.5)]">

              {/* Sphere reflection */}

              <span className="absolute left-[18%] top-[12%] h-[26%] w-[38%] rotate-[-25deg] rounded-full bg-white/45 blur-[6px]" />

              {/* Academy icon */}

              <span className="absolute inset-0 flex items-center justify-center">
                <GraduationCap
                  size={58}
                  strokeWidth={1.5}
                  className="text-[#134883] drop-shadow-[0_0_14px_rgba(19,72,131,0.55)]"
                />
              </span>
            </div>

            {/* TESLA Academy badge */}

            <span className="absolute -top-12 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold leading-none text-[#134883] shadow-lg ring-1 ring-[#F2CF00]/50">
              <Sparkles size={12} className="text-[#B59600]" />
              TESLA Academy
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
