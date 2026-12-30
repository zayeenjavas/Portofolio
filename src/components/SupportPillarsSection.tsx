import { motion } from "motion/react";
import { ClockIcon, CreditCardIcon, HelpCircleIcon, ShieldCheckIcon } from "lucide-react";
import { useTranslation } from "@/providers/language-provider";

const PILLARS = [
  { icon: CreditCardIcon, titleKey: "support.p1Title", descKey: "support.p1Desc" },
  { icon: ClockIcon, titleKey: "support.p2Title", descKey: "support.p2Desc" },
  { icon: ShieldCheckIcon, titleKey: "support.p3Title", descKey: "support.p3Desc" },
  { icon: HelpCircleIcon, titleKey: "support.p4Title", descKey: "support.p4Desc" },
];

export function SupportPillarsSection() {
  const { t } = useTranslation();

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#010101] sm:text-[52px]"
        >
          {t("support.title")}
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 divide-y divide-[#e9eaef] border border-[#e9eaef] sm:grid-cols-2 sm:divide-y-0">
          {PILLARS.map(({ icon: Icon, titleKey, descKey }, idx) => (
            <motion.div
              key={titleKey}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className={[
                "p-8",
                idx % 2 === 0 ? "sm:border-r sm:border-[#e9eaef]" : "",
                idx < 2 ? "sm:border-b sm:border-[#e9eaef]" : "",
              ].join(" ")}
            >
              <div className="flex size-10 items-center justify-center rounded-xl border border-[#e9eaef] bg-[#f9fafa] text-[#010101]">
                <Icon className="size-4" />
              </div>
              <h3 className="mt-5 text-xl font-medium tracking-tight text-[#010101]">
                {t(titleKey)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525b]">
                {t(descKey)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
