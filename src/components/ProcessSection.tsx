import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { useTranslation } from "@/providers/language-provider";
import { cn } from "@/lib/utils";

const WHATSAPP_URL =
  "https://wa.me/6287841549562?text=Halo%20Ahmad%2C%20saya%20ingin%20diskusi%20project.";

const AI_TOOL_PILLS = [
  "Figma",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Claude AI",
  "Vercel",
  "Midtrans",
  "Xendit",
];

const TABS = [
  {
    id: "tab1",
    labelKey: "process.tab1",
    descKey: "process.tab1Desc",
    tools: ["Figma", "PRD", "User Flow", "Schema"],
    metric: "Week 1",
    previewTitle: "Scope & Architecture",
  },
  {
    id: "tab2",
    labelKey: "process.tab2",
    descKey: "process.tab2Desc",
    tools: ["Design System", "Tailwind", "Responsive UI"],
    metric: "Week 1–2",
    previewTitle: "Interactive UI System",
  },
  {
    id: "tab3",
    labelKey: "process.tab3",
    descKey: "process.tab3Desc",
    tools: ["React", "Next.js", "PostgreSQL", "Claude AI", "Midtrans"],
    metric: "Week 2–3",
    previewTitle: "Fullstack & AI Build",
  },
  {
    id: "tab4",
    labelKey: "process.tab4",
    descKey: "process.tab4Desc",
    tools: ["Vercel", "Analytics", "SEO", "Monitoring"],
    metric: "Week 4",
    previewTitle: "Production Launch",
  },
] as const;

function ScrubWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {word}
    </motion.span>
  );
}

function ApproachMockup({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="mt-6 rounded-2xl border border-[#e9eaef] bg-[#fafafa] p-5 text-left shadow-sm">
        <div className="flex items-center justify-between text-[11px] text-[#52525b]">
          <span className="font-medium">Launch Timeline</span>
          <span>2–4 Weeks</span>
        </div>
        <div className="mt-2 text-lg font-semibold text-[#010101]">In Weeks</div>
        <div className="mt-4 flex items-end justify-between gap-2 pt-2">
          {["Plan", "Design", "Build", "Launch"].map((step, i) => (
            <div key={step} className="flex flex-1 flex-col items-center gap-1.5">
              <span
                className={cn(
                  "size-3 rounded-full",
                  i === 3 ? "bg-[#f97316]" : "bg-[#fdba74]"
                )}
                style={{ marginBottom: `${i * 8}px` }}
              />
              <span className="text-[10px] font-medium text-[#52525b]">{step}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#6082b6] to-[#3b5998] p-5 text-left shadow-lg">
        <div className="rounded-xl bg-white p-4 text-[#010101] shadow-md">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold">Sprint Layout Draft</span>
            <span className="rounded-full bg-[#dcfce7] px-2 py-0.5 text-[10px] font-semibold text-[#15803d]">
              In Progress
            </span>
          </div>
          <p className="mt-1.5 text-[11px] text-[#52525b]">
            Direct collaboration, clean components &amp; fast iterations.
          </p>
          <div className="mt-3 flex items-center gap-1.5">
            <span className="size-5 rounded-full bg-[#010101] text-[9px] font-bold text-white grid place-content-center">
              A
            </span>
            <span className="text-[10px] font-medium text-[#52525b]">
              Weekly Live Previews
            </span>
          </div>
        </div>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="mt-6 rounded-2xl border border-[#e9eaef] bg-[#fafafa] p-5 text-left shadow-sm">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#fef3c7] px-2.5 py-0.5 text-[10px] font-semibold text-[#92400e]">
            Modular Architecture
          </span>
          <span className="rounded-full bg-[#dbeafe] px-2.5 py-0.5 text-[10px] font-semibold text-[#1e40af]">
            API Ready
          </span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-[#e9eaef] bg-white p-3 text-center text-[11px] font-semibold text-[#010101]">
            Landing
          </div>
          <div className="rounded-xl border border-[#e9eaef] bg-white p-3 text-center text-[11px] font-semibold text-[#010101]">
            Dashboard
          </div>
          <div className="rounded-xl border border-[#e9eaef] bg-white p-3 text-center text-[11px] font-semibold text-[#010101]">
            AI + Pay
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="mt-6 rounded-2xl border border-white/12 bg-[#141418] p-5 text-left text-white shadow-lg">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[11px] text-white/60">Sprint Performance</div>
          <div className="mt-1 text-2xl font-semibold">99.9%</div>
        </div>
        <div className="flex items-end gap-1.5">
          {[22, 32, 44, 58].map((h, i) => (
            <span
              key={i}
              className="w-6 rounded-t-md bg-gradient-to-t from-[#4338ca] to-[#818cf8]"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProcessSection() {
  const { t } = useTranslation();
  const [activeId, setActiveId] = useState<string>("tab1");
  const activeTab = TABS.find((tab) => tab.id === activeId) ?? TABS[0];

  const headlineRef = useRef<HTMLDivElement>(null);
  const approachTrackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: headlineRef,
    offset: ["start 85%", "end 45%"],
  });

  const words = t("process.headline").split(" ");

  const approachCards = [
    { titleKey: "process.a1Title", descKey: "process.a1Desc", dark: false },
    { titleKey: "process.a2Title", descKey: "process.a2Desc", dark: true },
    { titleKey: "process.a3Title", descKey: "process.a3Desc", dark: false },
    { titleKey: "process.a4Title", descKey: "process.a4Desc", dark: true },
  ];

  const scrollApproach = (dir: -1 | 1) => {
    approachTrackRef.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <section id="process" className="overflow-hidden bg-[#010101] py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* 1. Scroll-scrubbed Word-by-Word Reveal */}
        <div
          ref={headlineRef}
          className="mx-auto flex max-w-4xl flex-col items-center py-8 text-center"
        >
          <span className="inline-flex rounded-full bg-[#f5f3ee] px-4 py-1.5 text-xs font-medium text-[#010101]">
            {t("process.eyebrow")}
          </span>
          <h2 className="mt-6 text-4xl font-normal leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl md:text-[64px]">
            {words.map((word, idx) => {
              const start = idx / words.length;
              const end = Math.min(1, start + 1 / words.length);
              return (
                <ScrubWord
                  key={`${word}-${idx}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </h2>
        </div>
      </div>

      {/* 2. Horizontal-Scrolling / Swipeable Alternating Approach Cards (00:05–00:09) */}
      <div className="mt-12">
        <div className="mx-auto mb-5 flex max-w-[1200px] items-center justify-end gap-2 px-5 sm:px-8">
          <button
            type="button"
            onClick={() => scrollApproach(-1)}
            aria-label="Previous approach"
            className="hidden size-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-[#010101] sm:flex"
          >
            <ArrowLeftIcon className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollApproach(1)}
            aria-label="Next approach"
            className="hidden size-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-[#010101] sm:flex"
          >
            <ArrowRightIcon className="size-4" />
          </button>
        </div>

        <div
          ref={approachTrackRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-8 lg:px-[max(2rem,calc((100vw-1200px)/2+2rem))]"
        >
          {approachCards.map((card, idx) => (
            <motion.div
              key={card.titleKey}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className={cn(
                "flex w-[84vw] max-w-[380px] shrink-0 snap-center flex-col justify-between rounded-[28px] border p-7 sm:w-[370px]",
                card.dark
                  ? "border-white/12 bg-[#0b0b0d] text-white"
                  : "border-[#e9eaef] bg-white text-[#010101]"
              )}
            >
              <div>
                <h3 className="text-2xl font-medium leading-[1.15] tracking-[-0.02em] sm:text-3xl">
                  {t(card.titleKey)}
                </h3>
                <p
                  className={cn(
                    "mt-3 text-sm leading-relaxed",
                    card.dark ? "text-white/70" : "text-[#52525b]"
                  )}
                >
                  {t(card.descKey)}
                </p>
              </div>

              <ApproachMockup index={idx} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* 3. AI Expertise & 4-Tab Process */}
      <div className="mx-auto mt-16 max-w-[1200px] border-t border-white/12 px-5 pt-14 sm:px-8">
        <h3 className="text-2xl font-medium tracking-[-0.02em] text-white sm:text-4xl">
          {t("process.aiTitle")}
        </h3>

        <div className="mt-8 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <InfiniteSlider gap={12} speed={35} speedOnHover={15}>
            {AI_TOOL_PILLS.map((tool) => (
              <span
                key={tool}
                className="inline-flex items-center rounded-full border border-white/15 bg-[#111113] px-4 py-2 text-xs font-medium text-white/85"
              >
                {tool}
              </span>
            ))}
          </InfiniteSlider>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className={cn(
                "cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                activeId === tab.id
                  ? "bg-white text-[#010101]"
                  : "border border-white/15 bg-[#111113] text-white/70 hover:text-white"
              )}
            >
              {t(tab.labelKey)}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mt-8 grid gap-8 rounded-[28px] bg-[#f9fafa] p-7 text-[#010101] sm:p-10 lg:grid-cols-12 lg:items-center"
          >
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-flex rounded-full border border-[#e9eaef] bg-white px-3.5 py-1 text-xs font-medium text-[#52525b]">
                {activeTab.metric}
              </span>
              <h4 className="text-2xl font-medium tracking-tight sm:text-3xl">
                {t(activeTab.labelKey)}
              </h4>
              <p className="text-base leading-relaxed text-[#52525b]">
                {t(activeTab.descKey)}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {activeTab.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-[#e9eaef] bg-white px-3 py-1 text-xs font-medium text-[#010101]"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#010101] px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
                >
                  <span>{t("process.cta")}</span>
                  <ArrowUpRightIcon className="size-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#e9eaef] bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-[#e9eaef] pb-4">
                  <span className="text-sm font-semibold text-[#010101]">
                    {activeTab.previewTitle}
                  </span>
                  <span className="rounded-full bg-[#010101] px-2.5 py-0.5 text-[11px] font-medium text-white">
                    {activeTab.metric}
                  </span>
                </div>
                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between rounded-xl bg-[#f3f4f6] px-4 py-3 text-xs font-medium text-[#010101]">
                    <span>Deliverable Ready</span>
                    <span className="text-[#16a34a]">Verified ✓</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-[#e9eaef] p-4">
                      <div className="text-[11px] text-[#52525b]">Stack</div>
                      <div className="mt-1 text-sm font-semibold text-[#010101]">
                        {activeTab.tools[0]}
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#e9eaef] p-4">
                      <div className="text-[11px] text-[#52525b]">Focus</div>
                      <div className="mt-1 text-sm font-semibold text-[#010101]">
                        Production Ready
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
