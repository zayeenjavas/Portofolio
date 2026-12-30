import { SparklesIcon } from "lucide-react";
import { useTranslation } from "@/providers/language-provider";

const WHATSAPP_URL =
  "https://wa.me/6287841549562?text=Halo%20Ahmad%2C%20saya%20ingin%20diskusi%20project.";

const SERVICE_CARDS = [
  {
    num: "/01",
    titleKey: "services.s1Title",
    descKey: "services.s1Desc",
    bg: "bg-[#ea3c00]",
    tags: ["Next.js", "React", "Admin Panel", "Auth"],
  },
  {
    num: "/02",
    titleKey: "services.s2Title",
    descKey: "services.s2Desc",
    bg: "bg-[#2f466d]",
    tags: ["UI/UX", "Design System", "Responsive", "Motion"],
  },
  {
    num: "/03",
    titleKey: "services.s3Title",
    descKey: "services.s3Desc",
    bg: "bg-[#005c70]",
    tags: ["Node.js", "PostgreSQL", "REST API", "Optimization"],
  },
  {
    num: "/04",
    titleKey: "services.s4Title",
    descKey: "services.s4Desc",
    bg: "bg-[#6c1bb8]",
    tags: ["Vercel", "CI/CD", "Monitoring", "Support"],
  },
  {
    num: "/05",
    titleKey: "services.s5Title",
    descKey: "services.s5Desc",
    bg: "bg-[#11131f]",
    tags: ["WhatsApp AI", "Instagram Bot", "24/7 Auto-Reply"],
  },
  {
    num: "/06",
    titleKey: "services.s6Title",
    descKey: "services.s6Desc",
    bg: "bg-[#432596]",
    tags: ["Midtrans", "Xendit", "QRIS", "Auto Status"],
  },
];

export function Services() {
  const { t } = useTranslation();

  return (
    <section id="services" className="bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-[1280px] space-y-6 px-3 sm:px-6">
        {SERVICE_CARDS.map((service, idx) => (
          <div
            key={service.num}
            style={{ top: `${16 + idx * 14}px` }}
            className={`sticky overflow-hidden rounded-[28px] p-6 text-white shadow-2xl sm:p-10 ${service.bg}`}
          >
            {/* Header Row: Title + /0X */}
            <div className="flex items-start justify-between gap-4">
              <h2 className="max-w-2xl text-2xl font-medium leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                {t(service.titleKey)}
              </h2>
              <span className="font-mono text-xl font-medium text-white/85 sm:text-3xl">
                {service.num}
              </span>
            </div>

            {/* Frosted Inner Glass Panel matching Video 00:18–00:24 */}
            <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md sm:mt-10 sm:p-8">
              <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-white/90 sm:text-base">
                {t(service.descKey)}
              </p>

              <div className="mt-6 flex justify-center">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-xs font-semibold text-[#010101] shadow-lg transition-transform hover:scale-105 sm:text-sm"
                >
                  <span>{t("services.cta")}</span>
                  <SparklesIcon className="size-3.5" />
                </a>
              </div>
            </div>

            {/* Bottom Mini UI Preview Strip */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {service.tags.map((tag) => (
                <div
                  key={tag}
                  className="flex h-20 flex-col justify-between rounded-xl border border-white/15 bg-black/20 p-3 backdrop-blur-xs"
                >
                  <div className="flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-white/40" />
                    <span className="size-1.5 rounded-full bg-white/25" />
                  </div>
                  <span className="text-xs font-medium text-white/90">{tag}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
