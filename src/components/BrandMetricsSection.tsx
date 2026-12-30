import { motion } from "motion/react";
import { RefreshCwIcon } from "lucide-react";
import { OrbixMark } from "@/components/Header";
import { useTranslation } from "@/providers/language-provider";

export function BrandMetricsSection() {
  const { t } = useTranslation();

  return (
    <section className="bg-[#f9fafa] py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#010101] sm:text-[52px]"
        >
          {t("brandMetrics.title")}
        </motion.h2>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {/* Card 1: Warm Beige (#efe3cf) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="flex min-h-[240px] flex-col justify-between rounded-[24px] bg-[#efe3cf] p-7 text-[#010101]"
          >
            <div>
              <span className="inline-flex rounded-full bg-[#010101] px-3.5 py-1 text-xs font-medium text-white">
                {t("brandMetrics.card1Tag")}
              </span>
            </div>

            <div>
              <div className="text-4xl font-medium tracking-tight">
                {t("brandMetrics.card1Val")}
              </div>
              <div className="mt-1 text-sm text-[#010101]/75">
                {t("brandMetrics.card1Label")}
              </div>
              <div className="mt-4 flex items-center -space-x-2">
                <img
                  src="/images/profile-hero.jpg"
                  alt="Ahmad Na'im"
                  className="size-8 rounded-full border-2 border-[#efe3cf] object-cover"
                />
                <span className="grid size-8 place-content-center rounded-full border-2 border-[#efe3cf] bg-[#010101] text-[10px] font-bold text-white">
                  SA
                </span>
                <span className="grid size-8 place-content-center rounded-full border-2 border-[#efe3cf] bg-[#008C8D] text-[10px] font-bold text-white">
                  SC
                </span>
                <span className="grid size-8 place-content-center rounded-full border-2 border-[#efe3cf] bg-white text-[10px] font-bold text-[#010101]">
                  AD
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Clean White */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex min-h-[240px] flex-col justify-between rounded-[24px] border border-[#e9eaef] bg-white p-7 text-[#010101]"
          >
            <div>
              <RefreshCwIcon className="size-8 text-[#010101]" />
              <h3 className="mt-4 text-2xl font-medium tracking-tight">
                {t("brandMetrics.card2Title")}
              </h3>
              <p className="mt-1 text-sm text-[#52525b]">
                {t("brandMetrics.card2Sub")}
              </p>
            </div>

            <div className="pt-6">
              <a
                href="#contact"
                className="orbix-shadow inline-flex h-10 items-center justify-center rounded-full bg-[#010101] px-5 text-xs font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                {t("brandMetrics.card2Cta")}
              </a>
            </div>
          </motion.div>

          {/* Card 3: Deep Dark-Teal (#0a2623) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-[24px] bg-[#0a2623] p-7 text-white"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            />

            <div className="relative z-10">
              <div className="text-4xl font-medium tracking-tight">
                {t("brandMetrics.card3Val")}
              </div>
              <div className="mt-1 text-sm text-white/80">
                {t("brandMetrics.card3Label")}
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-2 text-sm font-medium text-white/90">
              <OrbixMark className="size-5" />
              <span>Ahmad Na&apos;im Studio</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
