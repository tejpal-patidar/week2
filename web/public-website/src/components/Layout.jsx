import { Link, Outlet, useLocation } from 'react-router-dom'
import {
  Footer,
  Header,
  STICKY_CALL_OFFSET_CLASS,
  StickyCallButton,
  siteConfig,
} from 'shared-ui'
import { NAV_LINKS } from '../config/navigation.js'

export function Layout() {
  const location = useLocation()

  return (
    <div
      className={`flex min-h-screen flex-col bg-secondary-50 font-sans text-secondary-900 ${STICKY_CALL_OFFSET_CLASS}`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-primary-300"
      >
        Skip to main content
      </a>

      <Header
        brandName={siteConfig.brandName}
        logo={siteConfig.logo}
        navLinks={NAV_LINKS}
        activePath={location.pathname}
        LinkComponent={Link}
      />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer
        brandName={siteConfig.brandName}
        logo={siteConfig.logo}
        abn={siteConfig.abn}
        address={siteConfig.address}
        phone={siteConfig.phone}
        email={siteConfig.email}
        navLinks={NAV_LINKS}
        LinkComponent={Link}
      />

      <StickyCallButton phone={siteConfig.phone} label="Call Now" />
    </div>
  )
}
