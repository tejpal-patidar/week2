import { formatTelHref, siteConfig } from '../config/siteConfig.js'

export const STICKY_CALL_OFFSET_CLASS = 'pb-20 md:pb-24'

export function StickyCallButton({
  phone = siteConfig.phone,
  label = 'Call Now',
  className = '',
}) {
  const href = formatTelHref(phone)

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-primary-700 bg-primary-600/95 px-4 py-2.5 shadow-lg backdrop-blur-sm md:inset-x-auto md:bottom-5 md:right-5 md:rounded-full md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none ${className}`.trim()}
    >
      <a
        href={href}
        aria-label={`${label}: ${phone}`}
        className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-600 md:w-auto md:rounded-full md:shadow-lg md:focus-visible:ring-primary-500 md:focus-visible:ring-offset-white"
      >
        <svg
          className="h-4 w-4 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <span>
          {label}: {phone}
        </span>
      </a>
    </div>
  )
}
