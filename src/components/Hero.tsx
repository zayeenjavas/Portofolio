import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import {
  GlobeIcon,
  MailIcon,
  StarIcon,
} from "lucide-react";
import { LogoCloud } from "@/components/ui/logo-cloud";
import { useTranslation } from "@/providers/language-provider";

const WHATSAPP_URL =
  "https://wa.me/6287841549562?text=Halo%20Ahmad%2C%20saya%20ingin%20diskusi%20project.";

const TECH_LOGOS = [
  { src: "https://cdn.simpleicons.org/react/000000", alt: "React" },
  { src: "https://cdn.simpleicons.org/typescript/000000", alt: "TypeScript" },
  { src: "https://cdn.simpleicons.org/nextdotjs/000000", alt: "Next.js" },
  { src: "https://cdn.simpleicons.org/tailwindcss/000000", alt: "Tailwind CSS" },
  { src: "https://cdn.simpleicons.org/nodedotjs/000000", alt: "Node.js" },
  { src: "https://cdn.simpleicons.org/postgresql/000000", alt: "PostgreSQL" },
  { src: "https://cdn.simpleicons.org/vite/000000", alt: "Vite" },
  { src: "https://cdn.simpleicons.org/figma/000000", alt: "Figma" },
];

export function Hero() {
  const { t } = useTranslation();
  const badges = [t("hero.badge1"), t("hero.badge2"), t("hero.badge3")];
  const [badgeIdx, setBadgeIdx] = useState(0);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const meadowY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  useEffect(() => {
    const timer = setInterval(() => {
      setBadgeIdx((prev) => (prev + 1) % badges.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [badges.length]);

  return (
    <>
      {/* Full-bleed Sky & Meadow Hero matching Orbix Studio */}
      <section
        ref={heroRef}
        id="home"
        className="relative flex min-h-[780px] flex-col items-center justify-center overflow-hidden bg-[#f3f4f6] px-5 pt-28 pb-28 text-center sm:min-h-[880px]"
      >
        {/* Full-bleed Bright Sky & Green Meadow Landscape (zero seam) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            style={{ y: meadowY }}
            initial={{ scale: 1.06, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -inset-x-4 -top-8 bottom-0"
          >
            <img
              src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1800&q=85&auto=format&fit=crop"
              alt=""
              className="h-full w-full object-cover object-bottom"
              loading="eager"
            />
            {/* Seamless bright cloudy sky wash over upper 62% for crisp text legibility */}
            <div className="absolute inset-x-0 top-0 h-[68%] bg-[linear-gradient(180deg,#eef3f7_0%,rgba(238,243,247,0.92)_38%,rgba(241,245,248,0.72)_65%,transparent_100%)]" />
            {/* Smooth bottom fade into #fafafa */}
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#fafafa] via-[#fafafa]/85 to-transparent" />
          </motion.div>

          {/* Drifting soft clouds */}
          <motion.div
            animate={{ x: [0, 22, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 left-[8%] h-64 w-96 rounded-full bg-white/75 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -24, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-12 right-[8%] h-72 w-[420px] rounded-full bg-white/70 blur-3xl"
          />
        </div>

        {/* Centered Hero Content with Initial Load Staggered Reveal */}
        <motion.div
          style={{ y: contentY }}
          className="relative z-10 mx-auto flex max-w-4xl flex-col items-center"
        >
          {/* 1. Rotating Frosted Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex h-8 items-center gap-2 overflow-hidden rounded-full border border-[#e9eaef] bg-white/90 px-4 text-xs font-medium text-[#010101] shadow-sm backdrop-blur-md"
          >
            <GlobeIcon className="size-3.5 shrink-0 text-[#52525b]" />
            <AnimatePresence mode="wait">
              <motion.span
                key={badgeIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {badges[badgeIdx]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* 2. H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-4xl font-medium leading-[1.08] tracking-[-0.035em] text-[#010101] sm:text-5xl md:text-[64px]"
          >
            {t("hero.title")}
          </motion.h1>

          {/* 3. Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-[#010101]/75 sm:text-lg"
          >
            {t("hero.subtitle")}
          </motion.p>

          {/* 4. Rating / Trust Signal (stacked reviews under stars like Orbix) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex items-center gap-2.5 text-[#010101]"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-[#0f766e] text-xs font-bold text-white">
              A
            </span>
            <span className="text-xl font-semibold tracking-tight">{t("hero.ratingText")}</span>
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-0.5 text-[#ff6b35]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <StarIcon key={i} className="size-3.5 fill-current" />
                ))}
              </div>
              <span className="text-[11px] font-medium text-[#52525b]">
                {t("hero.ratingSub")}
              </span>
            </div>
          </motion.div>

          {/* 5. Dual Pill CTAs (compact centered pills like Orbix) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <a
              href="#contact"
              className="orbix-shadow inline-flex h-12 w-[235px] items-center justify-center rounded-full bg-[#010101] px-7 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              {t("hero.ctaPrimary")}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="orbix-shadow inline-flex h-12 w-[235px] items-center justify-center rounded-full border border-[#e9eaef] bg-white px-7 text-sm font-medium text-[#010101] transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              {t("hero.ctaSecondary")}
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Logo Marquee Section (#FAFAFA) */}
      <section className="bg-[#fafafa] py-12">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <p className="mb-6 text-sm font-medium text-[#52525b]">
            {t("hero.marqueeTitle")}
          </p>
          <LogoCloud logos={TECH_LOGOS} />
        </div>
      </section>

      {/* Value Track Section (#F9FAFA) matching Screenshot 2 */}
      <section className="bg-[#f9fafa] py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl px-5 text-center"
        >
          <h2 className="text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#010101] sm:text-5xl">
            {t("value.title")}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#52525b] sm:text-lg">
            {t("value.subtitle")}
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href="#contact"
              className="orbix-shadow inline-flex h-12 items-center justify-center rounded-full bg-[#010101] px-7 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              {t("value.cta")}
            </a>
          </div>

          <div className="mt-10 flex flex-col items-center gap-3">
            <span className="text-xs font-medium text-[#52525b]">
              {t("value.socialsLabel")}
            </span>
            <div className="flex items-center justify-center gap-3">
              <a
                href="https://github.com/zayeenjavas"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex size-10 items-center justify-center rounded-full border border-[#e9eaef] bg-white text-[#010101] shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.26 5.69.41.35.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/ahmaadznaeem/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex size-10 items-center justify-center rounded-full border border-[#e9eaef] bg-white text-[#010101] shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/ahmadznaim/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex size-10 items-center justify-center rounded-full border border-[#e9eaef] bg-white text-[#010101] shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
              <a
                href="mailto:ahmdnaim3@gmail.com"
                aria-label="Email"
                className="flex size-10 items-center justify-center rounded-full border border-[#e9eaef] bg-white text-[#010101] shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <MailIcon className="size-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
