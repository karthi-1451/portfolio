import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Medal,
  ArrowRight,
  Briefcase,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Reveal, SectionHeading, Tilt } from "../components/ui";
import { LINKS } from "../lib/data";

const CERTS = [
  {
    title: "Technical Certificates",
    desc: "Programming · Electronics · AI · Courses · Internships",
    icon: Award,
    href: LINKS.certificatesTechnical,
    cta: "Open Technical Certificates",
  },
  {
    title: "Non Technical Certificates",
    desc: "Sports · Karate · Silambam · Leadership · Events",
    icon: Medal,
    href: LINKS.certificatesNonTechnical,
    cta: "Open Non Technical Certificates",
  },
];

export function Certificates() {
  return (
    <section
      id="certificates"
      className="noise relative overflow-hidden px-6 py-28 md:py-36"
      style={{
        background:
          "linear-gradient(180deg, var(--bg-2) 0%, var(--graphite) 55%, var(--bg) 100%)",
      }}
    >
      <div
        className="blob float"
        style={{
          width: 500,
          height: 500,
          top: "20%",
          left: "35%",
          background: "var(--glow)",
          opacity: 0.5,
        }}
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          index="04 / PROOF"
          title="Certificates"
          subtitle="Grouped into two collections. Each opens as a dedicated page."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {CERTS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.12}>
              <Tilt className="group h-full" max={6}>
                <a
                  href={c.href}
                  target="_self"
                  rel="noopener noreferrer"
                  data-cursor="card"
                  className="glass gradient-border relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] p-9"
                  style={{ boxShadow: "var(--shadow)" }}
                >
                  <span
                    className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                    style={{ background: "var(--glow)" }}
                  />
                  <div className="relative">
                    <c.icon
                      size={44}
                      strokeWidth={1}
                      style={{ color: "var(--accent)" }}
                      className="transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110"
                    />
                    <h3 className="mt-8 font-syne text-[clamp(1.4rem,3vw,2rem)] font-extrabold leading-tight tracking-tight">
                      {c.title}
                    </h3>
                    <p
                      className="mt-3 font-mono2 text-[11.5px] leading-relaxed"
                      style={{ color: "var(--text-dim)" }}
                    >
                      {c.desc}
                    </p>
                  </div>
                  <div
                    className="relative mt-12 flex items-center gap-3 font-mono2 text-[10.5px] uppercase tracking-[0.2em]"
                    style={{ color: "var(--accent)" }}
                  >
                    <span className="link-underline">{c.cta}</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{
                        duration: 1.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowRight size={14} />
                    </motion.span>
                  </div>
                </a>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const PMA_IMAGES = [
  {
    src: "/images/pma1.jpeg",
    alt: "PMA Controls Internship — Outside view",
  },
  {
    src: "/images/pma2.jpeg",
    alt: "PMA Controls Internship — ks-92 simulation",
  },
  {
    src: "/images/pma3.jpeg",
    alt: "PMA Controls Internship — West 6100+",
  },
  {
    src: "/images/pma4.jpeg",
    alt: "PMA Controls Internship — ks 92",
  },
  {
    src: "/images/pma5.jpeg",
    alt: "PMA Controls Internship — fusion SCR",
  },
];

const INTERNSHIP_PILLARS = [
  {
    title: "Industrial Controllers",
    items: [
      "WEST 6100+ Process Controller",
      "KS98-2 Modular Controller",
      "Protherm 470 & Protherm 510",
      "Configuration, HMI pages & alarms",
    ],
  },
  {
    title: "Power Control Systems",
    items: [
      "Thyristor (SCR) Power Regulators",
      "Controlled heating power delivery",
      "Furnace temperature regulation",
    ],
  },
  {
    title: "Flow Measurement",
    items: [
      "Variable Area (Rotameter) Flowmeters",
      "Flow measurement principles",
      "Process flow monitoring",
    ],
  },
  {
    title: "Industrial Communication",
    items: [
      "Modbus TCP/IP protocol",
      "Controller & sensor networking",
      "Field device integration",
    ],
  },
];

export function Internship() {
  const pausedRef = useRef(false);
  const targetRef = useRef(0);
  const posRef = useRef(0);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const total = PMA_IMAGES.length;

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const speed = 0.22; // lower = slower, higher = faster

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!pausedRef.current) {
        targetRef.current += dt * speed;
      }

      // Smooth exponential glide toward target
      const diff = targetRef.current - posRef.current;
      posRef.current += diff * (1 - Math.exp(-dt * 7));

      // Keep numbers safely wrapped
      if (posRef.current >= total && targetRef.current >= total) {
        posRef.current -= total;
        targetRef.current -= total;
      } else if (posRef.current < 0 && targetRef.current < 0) {
        posRef.current += total;
        targetRef.current += total;
      }

      // Update each card directly on the GPU — NO React re-renders!
      for (let idx = 0; idx < total; idx++) {
        const el = cardRefs.current[idx];
        if (!el) continue;

        let offset = idx - posRef.current;
        while (offset > total / 2) offset -= total;
        while (offset < -total / 2) offset += total;
        const abs = Math.abs(offset);

        // Smooth 0 → 1 focus factor (1 = dead center, 0 = side)
        const focus = Math.max(0, 1 - abs / 0.85);
        const smoothFocus = focus * focus * (3 - 2 * focus);

        // Gentle fade to 0 well before ±2.5 wrap-around
        const edgeFade =
          abs >= 2.1
            ? 0
            : abs <= 1.0
              ? 1 - abs * 0.2
              : Math.max(0, 0.8 * Math.pow(1 - (abs - 1.0) / 1.1, 1.5));

        const x = offset * 215;
        const z = -abs * 120;
        const scale = Math.max(0.56, 1 - abs * 0.18);
        const rotY = offset * -24;

        el.style.transform = `translate3d(${x}px, 0, ${z}px) scale(${scale}) rotateY(${rotY}deg)`;
        el.style.zIndex = String(Math.round((5 - abs) * 100));
        el.style.opacity = String(edgeFade);
        el.style.pointerEvents = edgeFade < 0.15 ? "none" : "auto";

        // Smooth border & glow fade via CSS custom property
        const accentPct = (smoothFocus * 100).toFixed(1);
        const glowAlpha = (smoothFocus * 85).toFixed(1);
        el.style.borderColor = `color-mix(in srgb, var(--accent) ${accentPct}%, var(--border-strong))`;
        el.style.boxShadow = `0 24px 60px -18px color-mix(in srgb, var(--glow) ${glowAlpha}%, transparent), var(--shadow)`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [total]);

  const prev = () => {
    targetRef.current = Math.round(targetRef.current) - 1;
  };

  const next = () => {
    targetRef.current = Math.round(targetRef.current) + 1;
  };

  const goTo = (idx: number) => {
    let diff = idx - (targetRef.current % total);
    while (diff > total / 2) diff -= total;
    while (diff < -total / 2) diff += total;
    targetRef.current += diff;
  };

  return (
    <section
      id="internship"
      className="noise relative overflow-hidden px-6 py-28 md:py-36"
      style={{
        background:
          "linear-gradient(180deg, var(--charcoal) 0%, var(--navy-deep) 55%, var(--navy) 100%)",
      }}
    >
      <div className="absolute inset-0 grid-bg opacity-70" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          index="05 / EXPERIENCE"
          title="Internships & Industrial Experience"
        />

        {/* 3D Revolving Coverflow Carousel */}
        <Reveal>
          <div
            className="relative mx-auto mb-14 flex h-[280px] w-full max-w-5xl items-center justify-center sm:h-[340px] md:h-[380px]"
            style={{ perspective: "1200px" }}
            onMouseEnter={() => {
              pausedRef.current = true;
            }}
            onMouseLeave={() => {
              pausedRef.current = false;
            }}
          >
            {/* Subtle curved orbit line underneath */}
            <div
              className="pointer-events-none absolute bottom-4 left-1/2 h-14 w-[82%] -translate-x-1/2 rounded-[100%]"
              style={{
                borderBottom: "1px solid var(--border-strong)",
                opacity: 0.45,
              }}
            />

            {PMA_IMAGES.map((img, idx) => (
              <button
                key={img.src}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`View slide ${idx + 1}`}
                data-cursor="button"
                className="absolute h-[200px] w-[260px] overflow-hidden rounded-[22px] sm:h-[240px] sm:w-[320px] md:h-[270px] md:w-[360px]"
                style={{
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: "var(--border-strong)",
                  background: "var(--card)",
                  transformStyle: "preserve-3d",
                  willChange: "transform, opacity",
                }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}

            {/* Left / Right Controls */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              data-cursor="button"
              className="glass absolute left-1 z-[1000] flex h-10 w-10 items-center justify-center rounded-full sm:left-3"
              style={{
                border: "1px solid var(--border-strong)",
                color: "var(--accent)",
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              data-cursor="button"
              className="glass absolute right-1 z-[1000] flex h-10 w-10 items-center justify-center rounded-full sm:right-3"
              style={{
                border: "1px solid var(--border-strong)",
                color: "var(--accent)",
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </Reveal>

        {/* PMA Controls Internship Details Card */}
        <Reveal delay={0.1}>
          <Tilt className="group" max={3}>
            <div
              data-cursor="card"
              className="glass gradient-border relative overflow-hidden rounded-[32px] p-8 md:p-12"
              style={{ boxShadow: "var(--shadow)" }}
            >
              <motion.span
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, var(--accent), transparent)",
                }}
                animate={{ x: ["-40%", "40%", "-40%"] }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Header */}
              <div
                className="flex flex-col justify-between gap-6 border-b pb-8 md:flex-row md:items-center"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex items-start gap-5">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
                    style={{
                      border: "1px solid var(--border-strong)",
                      color: "var(--accent)",
                    }}
                  >
                    <Briefcase size={22} strokeWidth={1.3} />
                  </div>
                  <div>
                    <span
                      className="font-mono2 text-[10px] uppercase tracking-[0.25em]"
                      style={{ color: "var(--accent)" }}
                    >
                      Industrial Internship · Chennai
                    </span>
                    <h3 className="mt-1 font-syne text-[clamp(1.35rem,3vw,2rem)] font-extrabold leading-tight tracking-tight">
                      PMA Controls India Private Limited
                    </h3>
                    <p
                      className="mt-1 font-mono2 text-[11px] uppercase tracking-[0.16em]"
                      style={{ color: "var(--text-dim)" }}
                    >
                      29th June 2026 – 10th July 2026 · 2 Weeks
                    </p>
                  </div>
                </div>

                <a
                  href="/certificates/pma.pdf"
                  target="_self"
                  data-cursor="button"
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-full px-5 py-2.5 font-mono2 text-[10px] uppercase tracking-[0.2em] md:self-center"
                  style={{
                    border: "1px solid var(--border-strong)",
                    color: "var(--accent)",
                  }}
                >
                  <span className="link-underline">View Certificate</span>
                  <ArrowRight size={13} />
                </a>
              </div>

              {/* Overview */}
              <p
                className="mt-8 text-[14px] leading-[1.9]"
                style={{ color: "var(--text-dim)" }}
              >
                Hands-on industrial exposure to industrial automation, process
                control, and heat treatment systems. Gained practical insight
                into closed-loop temperature control—integrating sensors,
                process controllers, SCR-based power regulators, and Modbus
                communication—and contributed to a{" "}
                <strong style={{ color: "var(--text)" }}>
                  Rotary Furnace Control
                </strong>{" "}
                application for reliable, energy-efficient operation.
              </p>

              {/* 4 Key Focus Areas */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {INTERNSHIP_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl p-5"
                    style={{
                      border: "1px solid var(--border)",
                      background: "var(--card)",
                    }}
                  >
                    <h4
                      className="mb-3 font-mono2 text-[10px] font-medium uppercase tracking-[0.18em]"
                      style={{ color: "var(--accent)" }}
                    >
                      {pillar.title}
                    </h4>
                    <ul
                      className="space-y-1.5 text-[12px] leading-relaxed"
                      style={{ color: "var(--text-dim)" }}
                    >
                      {pillar.items.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Footer note */}
              <div className="mt-8 flex justify-center md:justify-start">
                <div
                  className="inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono2 text-[10px] uppercase tracking-[0.22em]"
                  style={{
                    border: "1px solid var(--border)",
                    color: "var(--accent)",
                  }}
                >
                  <Clock size={12} /> More experiences will be added soon
                </div>
              </div>
            </div>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
