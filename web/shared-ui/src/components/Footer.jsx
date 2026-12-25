import { formatTelHref, siteConfig } from '../config/siteConfig.js'

function DefaultLink({ to, className, children, ...props }) {
  return (
    <a href={to} className={className} {...props}>
      {children}
    </a>
  )
}

export function Footer({
  brandName = siteConfig.brandName,
  logo = siteConfig.logo,
  abn = siteConfig.abn,
  address = siteConfig.address,
  phone = siteConfig.phone,
  email = siteConfig.email,
  navLinks = [],
  LinkComponent = DefaultLink,
  className = '',
}) {
  const year = new Date().getFullYear()

  return (
    <footer
      className={`border-t border-secondary-800 bg-secondary-900 text-secondary-100 ${className}`.trim()}
    >
      <div className="container py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              {logo?.src ? (
                <img
                  src={logo.src}
                  alt={logo.alt || ''}
                  className="h-8 w-8 shrink-0 rounded-md object-contain"
                />
              ) : (
                <span
                  className="inline-flex h-8 shrink-0 items-center justify-center rounded-md bg-primary-500 px-2 font-mono text-xs font-semibold text-white"
                  aria-hidden="true"
                >
                  {logo?.label || '[LOGO]'}
                </span>
              )}
              <span className="text-base font-semibold text-white">
                {brandName}
              </span>
            </div>
            <p className="font-mono text-xs text-secondary-300">{abn}</p>
          </div>

          <div className="space-y-2 text-sm text-secondary-300">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-secondary-100">
              Contact
            </h2>
            <p className="break-words">{address}</p>
            <p>
              <a
                href={formatTelHref(phone)}
                className="rounded underline-offset-2 transition-colors hover:text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
              >
                {phone}
              </a>
            </p>
            <p className="break-all">
              <a
                href={`mailto:${email}`}
                className="rounded underline-offset-2 transition-colors hover:text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
              >
                {email}
              </a>
            </p>
          </div>

          {navLinks.length > 0 && (
            <nav aria-label="Footer navigation" className="space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-secondary-100">
                Quick Links
              </h2>
              <ul className="space-y-1.5 text-sm">
                {navLinks.map((link) => {
                  const target = link.to ?? link.href ?? '#'
                  return (
                    <li key={target}>
                      <LinkComponent
                        to={target}
                        className="rounded text-secondary-300 underline-offset-2 transition-colors hover:text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
                      >
                        {link.label}
                      </LinkComponent>
                    </li>
                  )
                })}
              </ul>
            </nav>
          )}
        </div>

        <div className="mt-8 border-t border-secondary-800 pt-6 text-xs text-secondary-400">
          © {year} {brandName}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
