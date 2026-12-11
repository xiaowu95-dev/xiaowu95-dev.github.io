import { motion } from 'framer-motion'
import { useI18n } from '@/i18n/useI18n'

export function AppStory({ prefix }: { prefix: string }) {
  const { t } = useI18n()
  const chips = t(`${prefix}.storyChips`).split('|').filter(Boolean)

  return (
    <section className="border-t border-white/[0.05] bg-black/15 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h2 className="font-display text-2xl font-semibold tracking-tight text-heading sm:text-3xl">
            {t(`${prefix}.storyHeading`)}
          </h2>
          <p className="mt-4 leading-relaxed text-gray-400">{t(`${prefix}.storyBody`)}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-gold-500/25 px-3 py-1 text-xs text-gray-400"
              >
                {chip}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
