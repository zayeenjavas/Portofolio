import { useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  LockIcon,
  RadioIcon,
  SparklesIcon,
} from "lucide-react";
import { useTranslation } from "@/providers/language-provider";

const WHATSAPP_URL =
  "https://wa.me/6287841549562?text=Halo%20Ahmad%2C%20saya%20ingin%20diskusi%20project.";

const PROJECTS = [
  {
    id: "sabana",
    nameKey: "portfolio.sabanaName",
    descKey: "portfolio.sabanaDesc",
    metricKey: "portfolio.sabanaMetric",
    url: "https://sabana-adventure.vercel.app/",
    isPrivate: true,
    cardGradient: "bg-gradient-to-b from-[#9ff5ea] via-[#d7faf5] to-[#f4fdfb]",
    accent: "#0f766e",
    badge: "A26-CS204",
  },
  {
    id: "scholarify",
    nameKey: "portfolio.scholarifyName",
    descKey: "portfolio.scholarifyDesc",
    metricKey: "portfolio.scholarifyMetric",
    url: "https://scholarify.id/",
    cardGradient: "bg-gradient-to-b from-[#b8dcff] via-[#e2f0ff] to-[#f6faff]",
    accent: "#1d4ed8",
    badge: "SNBT CBT",
  },
  {
    id: "aira",
    nameKey: "portfolio.airaName",
    descKey: "portfolio.airaDesc",
    metricKey: "portfolio.airaMetric",
    url: "https://aira-dry-cleaning.vercel.app/",
    cardGradient: "bg-gradient-to-b from-[#f5dec4] via-[#fbf1e4] to-[#fffaf4]",
    accent: "#9a3412",
    badge: "Booking",
  },
  {
    id: "custom",
    nameKey: "pricing.card3Title",
    descKey: "pricing.card3Subtitle",
    metricKey: "pricing.card3Price",
    url: WHATSAPP_URL,
    cardGradient: "bg-gradient-to-b from-[#dfd6ff] via-[#efeaff] to-[#faf8ff]",
    accent: "#5b21b6",
    badge: "2–4 Weeks",
    isCta: true,
  },
];

function LayeredDeviceMockup({
  title,
  metric,
  badge,
  accent,
}: {
  title: string;
  metric: string;
  badge: string;
  accent: string;
}) {
  return (
    <div className="relative flex h-44 w-full items-end justify-center overflow-hidden pt-4">
      {/* Left tilted screen */}
      <div className="w-24 -translate-x-2 translate-y-3 rounded-t-2xl border border-black/10 bg-white/90 p-2 shadow-md">
        <div className="h-1.5 w-8 rounded-full bg-black/15" />
        <div className="mt-2 h-14 rounded-lg bg-[#f3f4f6]" />
        <div className="mt-1.5 h-2 w-12 rounded-full bg-black/10" />
      </div>

      {/* Center prominent phone screen */}
      <div className="relative z-10 w-36 -mx-3 rounded-t-2xl border border-black/15 bg-white p-2.5 shadow-xl">
        <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-black/15" />
        <div className="flex items-center justify-between">
          <span
            className="rounded-full px-1.5 py-0.5 text-[8px] font-semibold text-white"
            style={{ backgroundColor: accent }}
          >
            {badge}
          </span>
          <span className="size-1.5 rounded-full bg-[#16a34a]" />
        </div>
        <div className="mt-2 truncate text-[10px] font-bold text-[#010101]">
          {title}
        </div>
        <div className="truncate text-[8px] text-[#52525b]">{metric}</div>
        <div className="mt-2 grid grid-cols-2 gap-1">
          <div className="h-10 rounded-md bg-[#f3f4f6]" />
          <div className="h-10 rounded-md bg-[#f3f4f6]" />
        </div>
      </div>

      {/* Right tilted screen */}
      <div className="w-24 translate-x-2 translate-y-3 rounded-t-2xl border border-black/10 bg-white/90 p-2 shadow-md">
        <div className="h-1.5 w-8 rounded-full bg-black/15" />
        <div className="mt-2 space-y-1.5">
          <div className="h-4 rounded bg-[#f3f4f6]" />
          <div className="h-4 rounded bg-[#f3f4f6]" />
          <div className="h-4 rounded bg-[#f3f4f6]" />
        </div>
      </div>
    </div>
  );
}

function LaurelStatCard({
  value,
  label,
  delay,
}: {
  value: string;
  label: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center justify-center rounded-2xl border border-[#e9eaef] bg-white px-4 py-6 text-center shadow-xs"
    >
      <div className="flex items-center gap-2 text-[#010101]">
        {/* Left laurel leaf */}
        <svg viewBox="0 0 24 44" className="h-9 w-5 text-[#d4d4d8]" fill="currentColor">
          <path d="M18 40C10 34 6 24 8 12C10 18 12 24 16 28C13 21 12 13 15 5C9 12 5 22 7 33C8 37 12 40 18 40Z" />
        </svg>
        <span className="text-2xl font-semibold tracking-tight text-[#010101] sm:text-3xl">
          {value}
        </span>
        {/* Right laurel leaf */}
        <svg viewBox="0 0 24 44" className="h-9 w-5 -scale-x-100 text-[#d4d4d8]" fill="currentColor">
          <path d="M18 40C10 34 6 24 8 12C10 18 12 24 16 28C13 21 12 13 15 5C9 12 5 22 7 33C8 37 12 40 18 40Z" />
        </svg>
      </div>
      <div className="mt-2 text-xs font-medium text-[#52525b]">{label}</div>
    </motion.div>
  );
}

export function Portfolio() {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);

  const stepTo = (nextIdx: number) => {
    setActiveIndex(Math.max(0, Math.min(PROJECTS.length - 1, nextIdx)));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    setIsDragging(true);
    startXRef.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setDragX(e.clientX - startXRef.current);
  };

  const onPointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragX < -60 && activeIndex < PROJECTS.length - 1) {
      setActiveIndex((prev) => prev + 1);
    } else if (dragX > 60 && activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
    }
    setDragX(0);
  };

  return (
    <section id="work" className="overflow-hidden bg-[#fafafa] py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          <h2 className="max-w-3xl text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#010101] sm:text-[52px]">
            {t("portfolio.title")}
          </h2>

          {/* Controls + DRAG indicator */}
          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => stepTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#e9eaef] bg-white text-[#010101] transition-colors hover:bg-[#010101] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowLeftIcon className="size-4" />
            </button>
            <span className="rounded-full border border-[#e9eaef] bg-white px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#52525b]">
              DRAG ↔ {activeIndex + 1}/{PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={() => stepTo(activeIndex + 1)}
              disabled={activeIndex === PROJECTS.length - 1}
              aria-label="Next project"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#e9eaef] bg-white text-[#010101] transition-colors hover:bg-[#010101] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowRightIcon className="size-4" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Curved Arc-Tilted Bright Pastel Card Deck matching Video 00:05–00:11 */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={[
          "relative mx-auto mt-12 flex h-[470px] w-full max-w-[1440px] items-center justify-center touch-pan-y sm:h-[510px]",
          isDragging ? "cursor-grabbing select-none" : "cursor-grab",
        ].join(" ")}
      >
        {PROJECTS.map((project, idx) => {
          const dragShift = dragX / 320;
          const diff = idx - activeIndex + dragShift;
          const absDiff = Math.abs(diff);

          const translateX = diff * 340;
          const translateY = Math.pow(absDiff, 1.35) * 28;
          const rotate = diff * 7.5;
          const scale = Math.max(0.84, 1 - absDiff * 0.065);
          const opacity = absDiff > 2.2 ? 0 : Math.max(0.45, 1 - absDiff * 0.16);
          const zIndex = 20 - Math.round(absDiff * 5);

          return (
            <motion.article
              key={project.id}
              onClick={() => {
                if (!isDragging && Math.abs(dragX) < 6 && idx !== activeIndex) {
                  setActiveIndex(idx);
                }
              }}
              animate={{
                x: translateX,
                y: translateY,
                rotate,
                scale,
                opacity,
              }}
              transition={
                isDragging
                  ? { type: "tween", duration: 0 }
                  : { type: "spring", stiffness: 260, damping: 26 }
              }
              style={{ zIndex }}
              className={`absolute flex h-[430px] w-[308px] flex-col justify-between overflow-hidden rounded-[28px] border border-black/8 px-5 pt-6 pb-5 text-[#010101] shadow-xl sm:h-[465px] sm:w-[345px] ${project.cardGradient}`}
            >
              {/* Top Red Broadcast Pill + White "Live Now" Pill */}
              <div className="flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-1.5">
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#ef4444] text-white shadow-sm">
                    <RadioIcon className="size-3.5" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#010101] shadow-sm">
                    <span>Live Now</span>
                    {project.isPrivate && <LockIcon className="size-2.5 text-[#52525b]" />}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-[#010101]">
                  {t(project.nameKey)}
                </h3>

                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#010101]/75 sm:text-sm">
                  {t(project.descKey)}
                </p>
              </div>

              {/* Layered 3-Device UI Mockup + Floating White "View Product" Pill */}
              <div className="relative mt-auto flex flex-col items-center">
                <LayeredDeviceMockup
                  title={t(project.nameKey)}
                  metric={t(project.metricKey)}
                  badge={project.badge}
                  accent={project.accent}
                />

                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="orbix-shadow relative z-20 -mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-xs font-semibold text-[#010101] transition-transform hover:scale-105"
                >
                  <span>
                    {project.isCta ? t("pricing.cta") : t("portfolio.liveDemo")}
                  </span>
                  <SparklesIcon className="size-3.5" />
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Editorial Statement + 4 Laurel-Wreath Stat Cards matching Video 00:12–00:14 */}
      <div className="mx-auto mt-20 max-w-4xl px-5 text-center sm:mt-24">
        <motion.h3
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-2xl font-medium leading-[1.2] tracking-[-0.03em] text-[#010101] sm:text-4xl"
        >
          {t("portfolio.statement")}
        </motion.h3>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[1, 2, 3, 4].map((i, idx) => (
            <LaurelStatCard
              key={i}
              value={t(`portfolio.laurel${i}Val`)}
              label={t(`portfolio.laurel${i}Label`)}
              delay={idx * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
