import { motion } from "motion/react";
import { useTranslation } from "@/providers/language-provider";

const PLATFORMS = [
  { name: "React", slug: "react" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "Vercel", slug: "vercel" },
  { name: "Figma", slug: "figma" },
];

export function PlatformsSection() {
  const { t } = useTranslation();

  return (
    <section className="bg-[#010101] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-white sm:text-[52px]"
        >
          {t("platforms.title")}
        </motion.h2>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {PLATFORMS.map((p, idx) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="flex h-20 items-center justify-center gap-3 rounded-xl border border-white/12 bg-[#0b0b0d] px-4 transition-colors hover:border-white/30"
            >
              <img
                src={`https://cdn.simpleicons.org/${p.slug}/ffffff`}
                alt={p.name}
                className="size-5 shrink-0"
                loading="lazy"
              />
              <span className="text-sm font-medium text-white">{p.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
