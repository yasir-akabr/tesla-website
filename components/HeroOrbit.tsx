
"use client";

import { useEffect, useRef } from "react";
import {
  Atom, FlaskConical, Sigma, Dna, Cpu, HeartPulse, Users, Video,
  ClipboardCheck, GraduationCap, MessageCircle, BarChart3,
} from "lucide-react";

const ITEMS = [
  ["Physics", Atom, "Clear concepts with numerical practice."],
  ["Chemistry", FlaskConical, "Reactions and theory made simple."],
  ["Mathematics", Sigma, "Step-by-step problem solving."],
  ["Biology", Dna, "Diagrams and concepts for life science."],
  ["JEE", Cpu, "Focused preparation for engineering entrance."],
  ["NEET", HeartPulse, "Focused preparation for medical entrance."],
  ["Mentorship", Users, "Guidance from teachers who know you."],
  ["Live Classes", Video, "Learn and ask questions in real time."],
  ["Tests", ClipboardCheck, "Regular practice to check your progress."],
  ["Scholarship", GraduationCap, "Rewards for hard-working students."],
  ["Doubts", MessageCircle, "Get your questions cleared quickly."],
  ["Analytics", BarChart3, "See your strengths and weak areas."],
] as const;

const INTRO_FAST = 1.8;
const CARD_EVERY = 3, CARD_STAYS = 2.7;
const SPIN_AFTER = 12;
const R = [200, 275, 350], SPEED = [12, -9, 7], SQUASH = 0.58;
const GOLD = "conic-gradient(from 20deg,#8a6410,#fff1b0,#c99a1e,#7a560b,#ffe58a,#a87c14,#fff6c8,#8a6410)";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const out = (p: number) => 1 - Math.pow(1 - p, 3);
const back = (p: number) => 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2);

export default function HeroOrbit() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLButtonElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const tiles = useRef<(HTMLDivElement | null)[]>([]);
  const circles = useRef<(SVGEllipseElement | null)[]>([]);
  const trails = useRef<(SVGEllipseElement | null)[]>([]);
  const beams = useRef<(SVGLineElement | null)[]>([]);
  const sparks = useRef<(HTMLSpanElement | null)[]>([]);
  const time = useRef(0);
  const loop = useRef(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let scale = 1, mx = 0, my = 0, sx = 0, sy = 0, orbit = 0, pace = 1, over = false;
    let raf = 0, seen = false, last = performance.now();

    const ro = new ResizeObserver(() => (
      scale = Math.min(el.clientWidth / 820, el.clientHeight / 560, 1.15)
    ));

    ro.observe(el);

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !seen) {
        time.current = loop.current = 0;
      }
      seen = e.isIntersecting;
    }, { threshold: 0.2 });

    io.observe(el);

    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      mx = (e.clientX - b.left) / b.width - 0.5;
      my = (e.clientY - b.top) / b.height - 0.5;
      over = true;
    };

    const leave = () => {
      mx = my = 0;
      over = false;
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);

      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!seen) return;

      const t = (time.current += dt);
      const intro = still ? 99 : t * INTRO_FAST;

      pace += ((over ? 0.2 : 1) - pace) * 0.06;
      orbit += still ? 0 : dt * pace;

      sx += (mx - sx) * 0.06;
      sy += (my - sy) * 0.06;

      if (stage.current) {
        stage.current.style.transform =
          `scale(${scale}) perspective(1200px) rotateY(${sx * 12}deg) rotateX(${-sy * 9}deg)`;
      }

      R.forEach((_, i) => {
        const p = out(clamp((intro - i * 0.25) / 1.1));
        const c = circles.current[i], tr = trails.current[i];

        if (c) c.style.strokeDashoffset = String(100 * (1 - p));
        if (tr) tr.style.opacity = String(p);
      });

      // Cards continue cycling without a full 360-degree spin
      if (intro > 12.4) loop.current += dt;

      const cardTime = loop.current;
      const turn = 0;

      const active = intro > 12.4
        ? Math.floor(cardTime / CARD_EVERY) % ITEMS.length
        : -1;

      const step = cardTime % CARD_EVERY;
      const show = clamp(step / 0.35) * clamp((CARD_STAYS - step) / 0.3);

      tiles.current.forEach((tile, i) => {
        if (!tile) return;

        const ring = Math.floor(i / 4);
        const start = 1.3 + i * 0.14;

        const p = clamp((intro - start) / 1.1);
        const fly = back(p);

        const a = (
          (
            (i % 4) * 90 +
            ring * 30 +
            15 +
            orbit * SPEED[ring] +
            turn * Math.sign(SPEED[ring])
          ) * Math.PI
        ) / 180;

        const depth = (Math.sin(a) + 1) / 2;
        const x = Math.cos(a) * R[ring] * fly;
        const rest = Math.sin(a) * R[ring] * SQUASH * fly;

        const y =
          rest -
          Math.sin(Math.PI * p) * 150 +
          Math.sin(orbit * 1.5 + i) * 8 * p;

        const on = i === active ? show : 0;

        const size =
          (0.72 + 0.4 * depth) *
          (0.2 + 0.8 * out(p)) *
          (1 + Math.sin(Math.PI * p) * 0.5) *
          (1 + 0.2 * on);

        tile.style.transform =
          `translate(${x}px, ${y}px) rotate(${(1 - out(p)) * 720}deg) scale(${size})`;

        tile.style.opacity = String(clamp(p * 5));

        tile.style.zIndex = String(
          i === active ? 2800 : p < 1 ? 2000 : 1000 + Math.round(rest)
        );

        const q = clamp((intro - start - 1.1) / 0.7);
        const ripple = tile.children[0] as HTMLElement;

        ripple.style.transform = `scale(${1 + q})`;
        ripple.style.opacity = String(q > 0 ? 1 - q : 0);

        (tile.lastElementChild as HTMLElement).style.opacity = String(q);

        const card = cards.current[i];

        if (card) {
          const below = y < -60;
          const k = Math.max(1, 0.7 / scale);
          const limit = Math.max(0, el.clientWidth / scale / 2 - 88 * k);
          const cx = Math.max(-limit, Math.min(limit, x));
          const lift = (1 - on) * (below ? -14 : 14);

          card.style.transform =
            `translate(${cx}px, ${y + (below ? 90 : -56) + lift}px) translate(-50%, ${below ? "0%" : "-100%"}) scale(${(0.85 + 0.15 * on) * k})`;

          card.style.transformOrigin = below ? "0 0" : "0 100%";
          card.style.opacity = String(on);

          const tip = card.querySelector<HTMLElement>("[data-tip]")!;

          tip.style.bottom = "-5px";

          tip.style.left =
            `${Math.max(12, Math.min(88, 50 + ((x - cx) / (164 * k)) * 100))}%`;

          tip.style.opacity = below ? "0" : "1";

          card.querySelector<HTMLElement>("[data-bar]")!.style.transform =
            `scaleX(${clamp(1 - step / CARD_STAYS)})`;
        }

        const beam = beams.current[i];

        if (beam) {
          beam.setAttribute("x2", String(x));
          beam.setAttribute("y2", String(y));

          beam.style.opacity = String(
            clamp(intro - 5.4) *
            (i === active ? 1 : 0.15 + 0.45 * depth)
          );
        }
      });

      const lp = clamp((intro - 3.9) / 1.4);
      const btn = logo.current;

      if (btn) {
        const jump = Math.sin(Math.PI * lp);
        const size = (0.2 + 0.8 * back(lp)) * (1 + jump * 0.35);

        // Logo keeps its entrance animation without a full rotation
        btn.style.transform =
          `translateY(${-jump * 170}px) perspective(900px) rotateY(0deg) rotate(${(1 - out(lp)) * 720}deg) scale(${size})`;

        btn.style.opacity = String(clamp(lp * 5));
        btn.parentElement!.style.zIndex = lp < 1 ? "3000" : "999";
      }

      const b = clamp((intro - 5.2) / 1.2);

      sparks.current.forEach((s, i) => {
        if (!s) return;

        const a = (i / 30) * Math.PI * 2;
        const d = 100 + out(b) * (110 + (i % 5) * 35);

        s.style.transform =
          `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + b * b * 50}px) scale(${1 - b * 0.7})`;

        s.style.opacity = String(b > 0 ? 1 - b : 0);
      });
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  // Clicking a coin jumps to its card
  const open = (i: number) => {
    loop.current = i * CARD_EVERY;
  };

  return (
    <div
      ref={root}
      className="relative flex h-[340px] w-full select-none items-center justify-center overflow-hidden sm:h-[500px] lg:h-[600px]"
    >
      <style>{`
        .coin {
          transform-style: preserve-3d;
          animation: coin 6s ease-in-out infinite;
        }

        .draw * {
          stroke-dasharray: 100;
          animation: draw 6s ease-in-out infinite;
        }

        .shine { animation: shine 3s ease-in-out infinite; }
        .orbit { animation: orbit 9s linear infinite; }
        .beam { animation: orbit 2s linear infinite reverse; }
        .logo3d { animation: logo 5s ease-in-out infinite; }
        .wave { animation: wave 3s ease-out infinite; }
        .star { animation: star 2.5s ease-in-out infinite; }
        .halo { animation: halo 8s linear infinite; }

        /* Gentle coin movement instead of a full 360-degree rotation */
        @keyframes coin {
          0%, 100% { transform: rotateY(-12deg); }
          50% { transform: rotateY(12deg); }
        }

        @keyframes draw {
          0% { stroke-dashoffset: 100; }
          22%, 100% { stroke-dashoffset: 0; }
        }

        @keyframes shine {
          0%, 40% { transform: translateX(-300%) rotate(25deg); }
          90%, 100% { transform: translateX(1000%) rotate(25deg); }
        }

        @keyframes orbit {
          to { stroke-dashoffset: -100; }
        }

        @keyframes logo {
          50% { transform: translateY(-7px) scale(1.05); }
        }

        @keyframes wave {
          from { transform: scale(1); opacity: .6; }
          to { transform: scale(1.7); opacity: 0; }
        }

        @keyframes star {
          0%, 100% { opacity: .1; transform: scale(.6); }
          50% { opacity: .9; transform: scale(1.4); }
        }

        @keyframes halo {
          to { transform: rotate(360deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .coin, .draw *, .shine, .orbit, .beam,
          .logo3d, .wave, .star, .halo {
            animation: none;
          }

          .wave { display: none; }
        }
      `}</style>

      {Array.from({ length: 24 }, (_, i) => (
        <span
          key={i}
          className="star absolute h-1 w-1 rounded-full bg-[#c99a1e]"
          style={{
            left: `${(i * 37 + 7) % 97}%`,
            top: `${(i * 53 + 11) % 93}%`,
            animationDelay: `${(i % 8) * 0.3}s`,
          }}
        />
      ))}

      <div ref={stage} className="absolute h-0 w-0">
        <svg
          width="720"
          height="420"
          viewBox="-360 -210 720 420"
          fill="none"
          className="absolute -left-[360px] -top-[210px] max-w-none overflow-visible"
        >
          {R.map((r, i) => (
            <g key={r}>
              <ellipse
                ref={(n) => { circles.current[i] = n; }}
                rx={r}
                ry={r * SQUASH}
                pathLength={100}
                strokeDasharray="100"
                strokeDashoffset="100"
                stroke="#134883"
                strokeOpacity="0.22"
                strokeWidth="1.5"
              />

              <ellipse
                ref={(n) => { trails.current[i] = n; }}
                rx={r}
                ry={r * SQUASH}
                pathLength={100}
                stroke="#c99a1e"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="6 44"
                className="orbit"
                style={{
                  opacity: 0,
                  animationDirection: i === 1 ? "reverse" : "normal",
                }}
              />
            </g>
          ))}

          {ITEMS.map(([label], i) => (
            <line
              key={label}
              ref={(n) => { beams.current[i] = n; }}
              x1="0"
              y1="0"
              x2="0"
              y2="0"
              pathLength={100}
              stroke="#c99a1e"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="4 16"
              className="beam"
              style={{ opacity: 0 }}
            />
          ))}
        </svg>

        {Array.from({ length: 30 }, (_, i) => (
          <span
            key={i}
            ref={(n) => { sparks.current[i] = n; }}
            className="pointer-events-none absolute -left-1 -top-1 h-2 w-2 rounded-full bg-[#F2CF00] opacity-0 shadow-[0_0_10px_3px_rgba(242,207,0,0.7)]"
            style={{ zIndex: 2500 }}
          />
        ))}

        <div
          className="absolute -left-[105px] -top-[105px] h-[210px] w-[210px]"
          style={{ zIndex: 999 }}
        >
          <button
            ref={logo}
            type="button"
            aria-label="Replay animation"
            onClick={() => (time.current = loop.current = 0)}
            className="relative h-full w-full rounded-full opacity-0"
          >
            {[0, 1, 2].map((d) => (
              <span
                key={d}
                className="wave absolute inset-0 rounded-full border-2 border-[#c99a1e]"
                style={{ animationDelay: `${d}s` }}
              />
            ))}

            <span className="halo absolute -inset-4 rounded-full bg-[conic-gradient(#F2CF00,transparent_30%,#134883_55%,transparent_80%,#F2CF00)] opacity-60 blur-lg" />

            <span
              className="relative block h-full w-full rounded-full p-[5px] shadow-[0_35px_55px_-22px_rgba(7,31,64,0.5)]"
              style={{ background: GOLD }}
            >
              <span className="flex h-full w-full items-center justify-center rounded-full bg-white">
                <img
                  src="/images/lolgooo.png"
                  alt="Tesla Medical & IIT Classes"
                  draggable={false}
                  className="logo3d w-[165px]"
                />
              </span>
            </span>
          </button>
        </div>

        {ITEMS.map(([label, Icon, text], i) => (
          <div
            key={label}
            ref={(n) => { cards.current[i] = n; }}
            style={{ zIndex: 4000 }}
            className="pointer-events-none absolute left-0 top-0 w-[164px] opacity-0"
          >
            <div className="rounded-2xl bg-gradient-to-br from-[#fff1b0] via-[#c99a1e] to-[#7a560b] p-px shadow-[0_18px_30px_-12px_rgba(7,31,64,0.6)]">
              <div className="relative overflow-hidden rounded-[15px] bg-[radial-gradient(circle_at_20%_0%,#2663a8,#0d2f5c_45%,#061a36)] px-3 pb-2.5 pt-5 text-center">
                <span className="shine absolute -top-8 left-0 h-40 w-4 bg-white/15 blur-md" />

                <p className="text-[13px] font-semibold text-white">
                  {label}
                </p>

                <p className="mt-1 text-[11px] leading-4 text-blue-100/85">
                  {text}
                </p>

                <span className="mt-2 block h-0.5 overflow-hidden rounded-full bg-white/10">
                  <span
                    data-bar
                    className="block h-full origin-left bg-gradient-to-r from-[#c99a1e] to-[#fff1b0]"
                  />
                </span>
              </div>
            </div>

            <span
              className="absolute -top-3.5 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full p-[2px] shadow-md"
              style={{ background: GOLD }}
            >
              <span className="flex h-full w-full items-center justify-center rounded-full bg-[#0d2f5c]">
                <Icon size={13} className="text-[#ffe58a]" />
              </span>
            </span>

            <span
              data-tip
              className="absolute h-2.5 w-2.5 -translate-x-1/2 rotate-45 bg-[#c99a1e]"
            />
          </div>
        ))}

        {ITEMS.map(([label, Icon], i) => (
          <div
            key={label}
            ref={(n) => { tiles.current[i] = n; }}
            onClick={() => open(i)}
            className="absolute -left-[41px] -top-[41px] h-[82px] w-[82px] cursor-pointer opacity-0"
          >
            <div className="absolute inset-0 rounded-full border-2 border-[#c99a1e] opacity-0" />

            <div className="h-full w-full transition-transform duration-300 [perspective:500px] hover:scale-125">
              <div
                className="coin relative h-full w-full"
                style={{ animationDelay: `${-i * 0.5}s` }}
              >
                {Array.from({ length: 11 }, (_, k) => (
                  <div
                    key={k}
                    className="absolute inset-0 rounded-full bg-[#9a7214]"
                    style={{ transform: `translateZ(${k - 5}px)` }}
                  />
                ))}

                {[0, 180].map((face) => (
                  <div
                    key={face}
                    className="absolute inset-0 rounded-full p-[6px] [backface-visibility:hidden]"
                    style={{
                      background: GOLD,
                      transform: `rotateY(${face}deg) translateZ(6px)`,
                    }}
                  >
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_32%_25%,#3b7cc4,#134883_48%,#05162e)] shadow-[inset_0_4px_10px_rgba(0,0,0,0.6)]">
                      <Icon
                        size={36}
                        strokeWidth={1.7}
                        className="draw text-[#ffe58a] drop-shadow-[0_2px_1px_rgba(0,0,0,0.7)]"
                      />

                      <span
                        className="shine absolute -top-6 left-0 h-32 w-4 bg-white/35 blur-[3px]"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <span className="absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-0.5 text-[11px] font-semibold text-[#134883] shadow-md">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
