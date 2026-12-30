import { useCallback, useEffect, useRef, useState } from "react";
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
    url: "https://sabana-adventure.vercel.app/",
    isPrivate: true,
    cardGradient: "bg-gradient-to-b from-[#8bf0e4] via-[#c7f9f2] to-[#e9fcf9]",
  },
  {
    id: "scholarify",
    nameKey: "portfolio.scholarifyName",
    descKey: "portfolio.scholarifyDesc",
    url: "https://scholarify.id/",
    cardGradient: "bg-gradient-to-b from-[#a8d4ff] via-[#d7ebff] to-[#f1f7ff]",
  },
  {
    id: "aira",
    nameKey: "portfolio.airaName",
    descKey: "portfolio.airaDesc",
    url: "https://aira-dry-cleaning.vercel.app/",
    cardGradient: "bg-gradient-to-b from-[#ebd1b3] via-[#f6e8d7] to-[#fcf7f0]",
  },
  {
    id: "custom",
    nameKey: "pricing.card3Title",
    descKey: "pricing.card3Subtitle",
    url: WHATSAPP_URL,
    cardGradient: "bg-gradient-to-b from-[#d2c8ff] via-[#eae4ff] to-[#f7f5ff]",
    isCta: true,
  },
];

function PhoneFrame({
  children,
  className = "",
  isCenter = false,
}: {
  children: React.ReactNode;
  className?: string;
  isCenter?: boolean;
}) {
  return (
    <div
      className={[
        "relative overflow-hidden rounded-t-[20px] border-[3px] border-b-0 border-[#141416] bg-white shadow-xl",
        isCenter ? "z-10 w-[138px] h-[206px] shadow-2xl" : "w-[96px] h-[168px] opacity-95",
        className,
      ].join(" ")}
    >
      {/* Dynamic Island + 9:41 Status Bar */}
      <div className="relative z-20 flex items-center justify-between px-2.5 pt-1.5 pb-1 text-[7px] font-bold">
        <span>9:41</span>
        <span className="h-2.5 w-9 rounded-full bg-[#141416]" />
        <span className="flex items-center gap-0.5">
          <span className="inline-block h-1.5 w-2 rounded-[1px] bg-current" />
        </span>
      </div>
      {children}
    </div>
  );
}

function ProjectPhoneMockup({ id }: { id: string }) {
  if (id === "sabana") {
    return (
      <div className="relative flex h-[215px] w-full items-end justify-center overflow-hidden pt-2">
        <PhoneFrame className="-mr-4 translate-y-2 text-white bg-[#0c120e]">
          <img
            src="/images/sabana-ai.jpg"
            alt="Sabana AI Assistant"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        </PhoneFrame>

        <PhoneFrame isCenter className="text-white bg-[#0c120e]">
          <img
            src="/images/sabana-home.jpg"
            alt="Sabana Admin Dashboard"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        </PhoneFrame>

        <PhoneFrame className="-ml-4 translate-y-2 text-white bg-[#0c120e]">
          <img
            src="/images/sabana-orders.jpg"
            alt="Sabana Orders"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        </PhoneFrame>
      </div>
    );
  }

  if (id === "scholarify") {
    return (
      <div className="relative flex h-[215px] w-full items-end justify-center overflow-hidden pt-2">
        {/* Left: SNBT Score */}
        <PhoneFrame className="-mr-4 translate-y-2 text-[#010101]">
          <div className="p-2 text-left">
            <div className="rounded-lg bg-[#eff6ff] p-1.5">
              <div className="text-[7px] font-medium text-[#1d4ed8]">Skor UTBK</div>
              <div className="text-sm font-bold text-[#010101]">742</div>
            </div>
            <div className="mt-1.5 space-y-1">
              <div className="h-2 w-full rounded bg-[#e2e8f0]" />
              <div className="h-2 w-4/5 rounded bg-[#e2e8f0]" />
              <div className="h-8 w-full rounded-md bg-[#dbeafe]" />
            </div>
          </div>
        </PhoneFrame>

        {/* Center: Scholarify Main */}
        <PhoneFrame isCenter className="text-[#010101]">
          <div className="px-2.5 pt-1 text-left">
            <div className="rounded-xl bg-[#008C8D] p-2 text-white">
              <div className="text-[7px] opacity-80">TryOut SNBT #14</div>
              <div className="mt-0.5 text-[10px] font-bold leading-tight">
                Siap Tembus PTN Impian
              </div>
              <div className="mt-1.5 inline-block rounded-full bg-[#FF8A00] px-1.5 py-0.5 text-[7px] font-bold text-[#1f1100]">
                Mulai Ujian
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <div className="rounded-lg bg-[#C0EBD7] p-1.5">
                <div className="text-[10px] font-bold text-[#00585a]">7</div>
                <div className="text-[6px] text-[#00585a]">Subtest</div>
              </div>
              <div className="rounded-lg bg-[#f3f4f6] p-1.5">
                <div className="text-[10px] font-bold text-[#010101]">98%</div>
                <div className="text-[6px] text-[#52525b]">Akurasi</div>
              </div>
            </div>
            <div className="mt-2 h-8 rounded-lg border border-[#e9eaef] bg-[#f9fafa] p-1.5">
              <div className="h-1.5 w-14 rounded bg-[#008C8D]/30" />
              <div className="mt-1 h-1.5 w-20 rounded bg-black/10" />
            </div>
          </div>
        </PhoneFrame>

        {/* Right: Passing Grade */}
        <PhoneFrame className="-ml-4 translate-y-2 text-[#010101]">
          <div className="p-2 text-left">
            <div className="text-[7px] font-bold text-[#010101]">Target PTN</div>
            <div className="mt-1.5 space-y-1.5">
              <div className="rounded-md bg-[#f3f4f6] p-1.5">
                <div className="text-[7px] font-semibold">UGM · Teknik</div>
                <div className="mt-0.5 h-1 w-full rounded bg-[#008C8D]" />
              </div>
              <div className="rounded-md bg-[#f3f4f6] p-1.5">
                <div className="text-[7px] font-semibold">ITB · STEI</div>
                <div className="mt-0.5 h-1 w-4/5 rounded bg-[#FF8A00]" />
              </div>
            </div>
          </div>
        </PhoneFrame>
      </div>
    );
  }

  if (id === "aira") {
    return (
      <div className="relative flex h-[215px] w-full items-end justify-center overflow-hidden pt-2">
        {/* Left: Pricing */}
        <PhoneFrame className="-mr-4 translate-y-2 text-[#010101]">
          <div className="p-2 text-left">
            <div className="text-[7px] font-bold">Daftar Harga</div>
            <div className="mt-1.5 space-y-1">
              <div className="flex justify-between rounded bg-[#fef3c7] px-1.5 py-1 text-[6px] font-semibold">
                <span>Jas</span>
                <span>Rp25k</span>
              </div>
              <div className="flex justify-between rounded bg-[#f3f4f6] px-1.5 py-1 text-[6px]">
                <span>Gaun</span>
                <span>Rp45k</span>
              </div>
              <div className="flex justify-between rounded bg-[#f3f4f6] px-1.5 py-1 text-[6px]">
                <span>Sepatu</span>
                <span>Rp30k</span>
              </div>
            </div>
          </div>
        </PhoneFrame>

        {/* Center: Booking */}
        <PhoneFrame isCenter className="text-[#010101]">
          <div className="px-2.5 pt-1 text-left">
            <div className="rounded-xl bg-[#1f2937] p-2 text-white">
              <div className="text-[7px] text-amber-300">Aira Dry Cleaning</div>
              <div className="mt-0.5 text-[10px] font-bold">Booking Pickup</div>
              <div className="mt-1 text-[7px] text-white/75">Antar-jemput gratis</div>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center justify-between rounded-lg border border-[#e9eaef] px-2 py-1.5 text-[7px]">
                <span className="font-semibold">Jadwal Jemput</span>
                <span className="rounded bg-[#16a34a]/15 px-1 text-[#16a34a]">14:00</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-[#e9eaef] px-2 py-1.5 text-[7px]">
                <span className="font-semibold">Pembayaran</span>
                <span className="font-bold">QRIS</span>
              </div>
              <div className="rounded-full bg-[#010101] py-1 text-center text-[7px] font-semibold text-white">
                Konfirmasi Order
              </div>
            </div>
          </div>
        </PhoneFrame>

        {/* Right: Map / Status */}
        <PhoneFrame className="-ml-4 translate-y-2 text-[#010101]">
          <div className="p-2 text-left">
            <div className="text-[7px] font-bold">Status Cucian</div>
            <div className="mt-1.5 rounded-lg bg-[#ecfdf5] p-1.5 text-[7px] font-semibold text-[#047857]">
              Siap Diantar ✓
            </div>
            <div className="mt-1.5 h-14 rounded-lg bg-[#f3f4f6]" />
          </div>
        </PhoneFrame>
      </div>
    );
  }

  return (
    <div className="relative flex h-[215px] w-full items-end justify-center overflow-hidden pt-2">
      <PhoneFrame className="-mr-4 translate-y-2 text-[#010101]">
        <div className="p-2 text-left">
          <div className="rounded-lg bg-[#ede9fe] p-1.5 text-[7px] font-bold text-[#5b21b6]">
            AI Bot 24/7
          </div>
          <div className="mt-1.5 space-y-1">
            <div className="h-5 rounded-lg bg-[#f3f4f6]" />
            <div className="ml-2 h-5 rounded-lg bg-[#5b21b6]/15" />
          </div>
        </div>
      </PhoneFrame>

      <PhoneFrame isCenter className="text-[#010101]">
        <div className="px-2.5 pt-1 text-left">
          <div className="rounded-xl bg-[#010101] p-2 text-white">
            <div className="text-[7px] text-white/70">Custom Suite</div>
            <div className="mt-0.5 text-[10px] font-bold">Web + AI + Pay</div>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <div className="rounded-lg bg-[#f3f4f6] p-1.5">
              <div className="text-[9px] font-bold">Midtrans</div>
              <div className="text-[6px] text-[#52525b]">Auto Paid</div>
            </div>
            <div className="rounded-lg bg-[#ede9fe] p-1.5">
              <div className="text-[9px] font-bold text-[#5b21b6]">WA AI</div>
              <div className="text-[6px] text-[#5b21b6]">24/7 Reply</div>
            </div>
          </div>
        </div>
      </PhoneFrame>

      <PhoneFrame className="-ml-4 translate-y-2 text-[#010101]">
        <div className="p-2 text-left">
          <div className="text-[7px] font-bold">Checkout</div>
          <div className="mt-1.5 h-16 rounded-lg bg-[#f3f4f6]" />
        </div>
      </PhoneFrame>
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
        <svg viewBox="0 0 24 44" className="h-9 w-5 text-[#d4d4d8]" fill="currentColor">
          <path d="M18 40C10 34 6 24 8 12C10 18 12 24 16 28C13 21 12 13 15 5C9 12 5 22 7 33C8 37 12 40 18 40Z" />
        </svg>
        <span className="text-2xl font-semibold tracking-tight text-[#010101] sm:text-3xl">
          {value}
        </span>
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
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [cardTransforms, setCardTransforms] = useState<
    { rotate: number; y: number; scale: number }[]
  >(() => PROJECTS.map(() => ({ rotate: 0, y: 0, scale: 1 })));
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, scrollLeft: 0 });

  const updateArcTransforms = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;

    const next = cardRefs.current.map((card) => {
      if (!card) return { rotate: 0, y: 0, scale: 1 };
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = (cardCenter - center) / 360;
      const absDist = Math.abs(dist);
      return {
        rotate: Math.max(-10, Math.min(10, dist * 5.5)),
        y: Math.min(28, Math.pow(absDist, 1.35) * 16),
        scale: Math.max(0.9, 1 - absDist * 0.04),
      };
    });
    setCardTransforms(next);
  }, []);

  useEffect(() => {
    updateArcTransforms();
    window.addEventListener("resize", updateArcTransforms);
    return () => window.removeEventListener("resize", updateArcTransforms);
  }, [updateArcTransforms]);

  const scrollByCard = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    const track = trackRef.current;
    if (!track) return;
    setIsDragging(true);
    dragStart.current = { x: e.pageX, scrollLeft: track.scrollLeft };
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const walk = (e.pageX - dragStart.current.x) * 1.35;
    trackRef.current.scrollLeft = dragStart.current.scrollLeft - walk;
  };

  const stopDrag = () => setIsDragging(false);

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

          {/* Minimal Desktop Arrow Controls + Swipe Hint */}
          <div className="mt-6 hidden items-center gap-3 sm:flex">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll projects left"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#e9eaef] bg-white text-[#010101] transition-colors hover:bg-[#010101] hover:text-white"
            >
              <ArrowLeftIcon className="size-4" />
            </button>
            <span className="rounded-full border border-[#e9eaef] bg-white px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#52525b]">
              SWIPE / DRAG ↔
            </span>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll projects right"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#e9eaef] bg-white text-[#010101] transition-colors hover:bg-[#010101] hover:text-white"
            >
              <ArrowRightIcon className="size-4" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Native Horizontal Scroll + Touch Swipe + Mouse Drag + Arc Tilt */}
      <div
        ref={trackRef}
        onScroll={updateArcTransforms}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        className={[
          "mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pt-4 pb-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-12 sm:px-10 lg:px-[max(2rem,calc((100vw-1120px)/2))]",
          isDragging ? "cursor-grabbing select-none" : "cursor-grab",
        ].join(" ")}
      >
        {PROJECTS.map((project, idx) => {
          const tf = cardTransforms[idx] ?? { rotate: 0, y: 0, scale: 1 };
          return (
            <article
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              style={{
                transform: `translateY(${tf.y}px) rotate(${tf.rotate}deg) scale(${tf.scale})`,
              }}
              className={`relative flex h-[435px] w-[82vw] max-w-[345px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[28px] border border-black/8 px-5 pt-6 pb-5 text-[#010101] shadow-xl transition-transform duration-150 ease-out sm:h-[470px] sm:w-[345px] ${project.cardGradient}`}
            >
              {/* Top Red Broadcast Pill + White "Live Now" Pill */}
              <div className="flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-1.5">
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#ef4444] text-white shadow-sm">
                    <RadioIcon className="size-3.5" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#010101] shadow-sm">
                    <span>Live Now</span>
                    {project.isPrivate && (
                      <LockIcon className="size-2.5 text-[#52525b]" />
                    )}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-[#010101]">
                  {t(project.nameKey)}
                </h3>

                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#010101]/75 sm:text-sm">
                  {t(project.descKey)}
                </p>
              </div>

              {/* Realistic 3-Phone Layered Mockup + Bottom Fade + Floating "View Product" Pill */}
              <div className="relative mt-auto flex flex-col items-center">
                <ProjectPhoneMockup id={project.id} />

                {/* Soft bottom fade like ZenFamy card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 bg-gradient-to-t from-white/80 via-white/35 to-transparent"
                />

                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="orbix-shadow relative z-20 -mt-9 inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-xs font-semibold text-[#010101] transition-transform hover:scale-105"
                >
                  <span>
                    {project.isCta ? t("pricing.cta") : t("portfolio.liveDemo")}
                  </span>
                  <SparklesIcon className="size-3.5" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {/* Editorial Statement + 4 Laurel-Wreath Stat Cards */}
      <div className="mx-auto mt-16 max-w-4xl px-5 text-center sm:mt-20">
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
