import { motion } from "motion/react";
import { ArrowUpRightIcon, FolderGit2Icon, SparklesIcon } from "lucide-react";
import { useTranslation } from "@/providers/language-provider";

const CASE_STUDIES = [
  {
    id: "sabana",
    nameKey: "portfolio.sabanaName",
    catKey: "portfolio.sabanaCat",
    descKey: "portfolio.sabanaDesc",
    url: "https://sabana-adventure.vercel.app/",
    image: "/images/sabana-home.jpg",
    isMobileShot: true,
  },
  {
    id: "scholarify",
    nameKey: "portfolio.scholarifyName",
    catKey: "portfolio.scholarifyCat",
    descKey: "portfolio.scholarifyDesc",
    url: "https://scholarify.id/",
    repoUrl:
      "https://github.com/ZayeenJavas313/Company-Profile---Scholarify-Academy/tree/main/landing-page",
  },
  {
    id: "aira",
    nameKey: "portfolio.airaName",
    catKey: "portfolio.airaCat",
    descKey: "portfolio.airaDesc",
    url: "https://aira-dry-cleaning.vercel.app/",
    repoUrl: "https://github.com/ZayeenJavas313/Aira-Dry-Cleaning",
    image: "/images/aira-desktop.jpg",
  },
];

export function CaseStudiesSection() {
  const { t } = useTranslation();

  return (
    <section id="case-studies" className="bg-[#fafafa] py-24 sm:py-32">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <h2 className="text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#010101] sm:text-[52px]">
            {t("caseStudies.title")}
          </h2>
          <p className="mt-4 max-w-2xl text-base text-[#52525b] sm:text-lg">
            {t("caseStudies.subtitle")}
          </p>
          <a
            href="#work"
            className="orbix-shadow mt-7 inline-flex h-11 items-center gap-2 rounded-full border border-[#e9eaef] bg-white px-6 text-sm font-medium text-[#010101] transition-transform hover:-translate-y-0.5"
          >
            <span>{t("caseStudies.viewAll")}</span>
            <SparklesIcon className="size-3.5" />
          </a>
        </motion.div>

        <div className="mt-14 space-y-8">
          {CASE_STUDIES.map((cs, idx) => (
            <motion.article
              key={cs.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden rounded-[28px] border border-[#e9eaef] bg-white p-5 shadow-sm sm:p-8"
            >
              {/* Device Mockup Preview */}
              <div className="overflow-hidden rounded-2xl border border-[#e9eaef] bg-[#f3f4f6]">
                {cs.image ? (
                  cs.isMobileShot ? (
                    <div className="flex h-64 items-center justify-center gap-4 bg-gradient-to-br from-[#0d1f18] to-[#1a3c2f] p-6 sm:h-80">
                      <img
                        src="/images/sabana-ai.jpg"
                        alt="Sabana AI"
                        className="hidden h-56 w-auto rounded-2xl border-2 border-white/15 object-cover shadow-2xl sm:block"
                      />
                      <img
                        src={cs.image}
                        alt={t(cs.nameKey)}
                        className="h-60 w-auto rounded-2xl border-2 border-white/20 object-cover shadow-2xl sm:h-72"
                      />
                      <img
                        src="/images/sabana-orders.jpg"
                        alt="Sabana Orders"
                        className="hidden h-56 w-auto rounded-2xl border-2 border-white/15 object-cover shadow-2xl sm:block"
                      />
                    </div>
                  ) : (
                    <img
                      src={cs.image}
                      alt={t(cs.nameKey)}
                      className="h-60 w-full object-cover object-top sm:h-80"
                    />
                  )
                ) : (
                  <div className="flex h-60 w-full items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#134e4a] to-[#042f2e] p-6 sm:h-80">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 text-[#010101] shadow-2xl">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-[#008C8D] px-3 py-1 text-xs font-bold text-white">
                          Scholarify CBT
                        </span>
                        <span className="text-xs font-semibold text-[#52525b]">
                          SNBT Analytics
                        </span>
                      </div>
                      <div className="mt-4 text-xl font-bold">
                        TryOut UTBK-SNBT Platform
                      </div>
                      <div className="mt-4 grid grid-cols-3 gap-2">
                        <div className="rounded-xl bg-[#C0EBD7] p-3 text-center">
                          <div className="text-lg font-bold text-[#00585a]">7</div>
                          <div className="text-[10px] text-[#00585a]">Subtests</div>
                        </div>
                        <div className="rounded-xl bg-[#FF8A00] p-3 text-center">
                          <div className="text-lg font-bold text-[#1f1100]">1000</div>
                          <div className="text-[10px] text-[#1f1100]">Max Score</div>
                        </div>
                        <div className="rounded-xl bg-[#f3f4f6] p-3 text-center">
                          <div className="text-lg font-bold">PTN</div>
                          <div className="text-[10px] text-[#52525b]">Target</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Meta + Description + CTA */}
              <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                  <h3 className="text-2xl font-medium tracking-[-0.02em] text-[#010101] sm:text-[32px]">
                    {t(cs.nameKey)}
                  </h3>
                  <div className="mt-1 text-xs font-medium text-[#52525b]">
                    {t(cs.catKey)}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#52525b] sm:text-base">
                    {t(cs.descKey)}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  <a
                    href={cs.url}
                    target="_blank"
                    rel="noreferrer"
                    className="orbix-shadow inline-flex h-11 items-center gap-2 rounded-full bg-[#010101] px-6 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                  >
                    <span>{t("caseStudies.readMore")}</span>
                    <ArrowUpRightIcon className="size-4" />
                  </a>
                  {cs.repoUrl && (
                    <a
                      href={cs.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-[#e9eaef] bg-white px-5 text-sm font-medium text-[#010101] hover:bg-[#f3f4f6]"
                    >
                      <FolderGit2Icon className="size-4" />
                      <span>{t("portfolio.repo")}</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
