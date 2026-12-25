import { useEffect, useId, useRef, useState } from 'react'
import { siteConfig } from '../config/siteConfig.js'

function DefaultLink({ to, className, onClick, children, ...props }) {
  return (
    <a href={to} className={className} onClick={onClick} {...props}>
      {children}
    </a>
  )
}

function LogoMark({ logo }) {
  if (logo?.src) {
    return (
      <img
        src={logo.src}
        alt={logo.alt || ''}
        className="h-9 w-9 shrink-0 rounded-lg object-contain"
      />
    )
  }

  return (
    <span
      className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg bg-primary-600 px-2.5 font-mono text-xs font-semibold text-white"
      aria-hidden="true"
    >
      {logo?.label || '[LOGO]'}
    </span>
  )
}

export function Header({
  brandName = siteConfig.brandName,
  logo = siteConfig.logo,
  navLinks = [],
  activePath = '',
  homeTo = '/',
  ariaLabel = 'Main navigation',
  LinkComponent = DefaultLink,
  className = '',
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuId = useId()
  const toggleButtonRef = useRef(null)

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        toggleButtonRef.current?.focus()
      }
    }

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [isMenuOpen])

  const isLinkActive = (target) => {
    if (!target) return false
    if (target === '/') return activePath === '/'
    return activePath === target || activePath.startsWith(`${target}/`)
  }

  return (
    <header
      className={`sticky top-0 z-30 border-b border-secondary-200 bg-white/95 backdrop-blur-sm ${className}`.trim()}
    >
      <div className="container flex min-h-[4rem] items-center justify-between gap-3 py-2">
        <LinkComponent
          to={homeTo}
          onClick={() => setIsMenuOpen(false)}
          className="flex min-w-0 items-center gap-2.5 rounded-lg pr-2 text-secondary-900 transition-colors hover:text-primary-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
        >
          <LogoMark logo={logo} />
          <span className="truncate text-base font-semibold tracking-tight sm:text-lg">
            {brandName}
          </span>
        </LinkComponent>

        <nav
          aria-label={ariaLabel}
          className="hidden md:flex md:items-center md:gap-1"
        >
          {navLinks.map((link) => {
            const target = link.to ?? link.href ?? '#'
            const active = isLinkActive(target)
            return (
              <LinkComponent
                key={target}
                to={target}
                aria-current={active ? 'page' : undefined}
                className={`rounded-lg px-3 py-2 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${
                  active
                    ? 'bg-primary-50 font-semibold text-primary-700'
                    : 'font-medium text-secondary-700 hover:bg-secondary-100 hover:text-secondary-900'
                }`}
              >
                {link.label}
              </LinkComponent>
            )
          })}
        </nav>

        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls={menuId}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-secondary-200 text-secondary-700 transition-colors hover:bg-secondary-100 hover:text-secondary-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 md:hidden"
        >
          {isMenuOpen ? (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          )}
        </button>
      </div>

      {isMenuOpen && (
        <nav
          id={menuId}
          aria-label={`${ariaLabel} mobile`}
          className="border-t border-secondary-200 bg-white md:hidden"
        >
          <div className="container flex flex-col gap-1 py-3">
            {navLinks.map((link) => {
              const target = link.to ?? link.href ?? '#'
              const active = isLinkActive(target)
              return (
                <LinkComponent
                  key={target}
                  to={target}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-inset ${
                    active
                      ? 'bg-primary-50 font-semibold text-primary-700'
                      : 'font-medium text-secondary-700 hover:bg-secondary-100 hover:text-secondary-900'
                  }`}
                >
                  {link.label}
                </LinkComponent>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}
