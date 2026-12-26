import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export type PageRoute =
  | '/'
  | '/about'
  | '/products'
  | '/infrastructure'
  | '/industries'
  | '/clients'
  | '/contact';

interface PageBannerProps {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  description: string;
  onGoHome: () => void;
  actionLabel?: string;
  onAction?: () => void;
}

export function PageBanner({
  breadcrumb,
  eyebrow,
  title,
  description,
  onGoHome,
  actionLabel,
  onAction,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/25 bg-[#2A4A56] text-white">
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.15, scale: 1 }}
        animate={{ opacity: 0.35, scale: 1.15 }}
        transition={{ duration: 5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 82% 22%, rgba(23,219,236,0.24), transparent 52%)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <motion.nav
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-[#DDF2F5]/80"
        >
          <button
            type="button"
            onClick={onGoHome}
            className="transition-colors hover:text-[#7CEBF5]"
          >
            Home
          </button>
          <span aria-hidden="true" className="text-[#7CEBF5]/60">
            /
          </span>
          <span className="font-medium text-[#7CEBF5]">{breadcrumb}</span>
        </motion.nav>

        <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
              className="text-sm font-semibold tracking-wide text-[#7CEBF5]"
            >
              {eyebrow}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="text-balance mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35, ease: 'easeOut' }}
              className="mt-4 text-base leading-relaxed text-[#EDF5F7]/85"
            >
              {description}
            </motion.p>
          </div>

          {actionLabel && onAction && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45, ease: 'easeOut' }}
              type="button"
              onClick={onAction}
              className="group inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#17DBEC] px-6 py-3 text-sm font-semibold text-[#003E53] transition-all hover:-translate-y-0.5 hover:bg-[#7CEBF5] sm:w-auto"
            >
              {actionLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
}