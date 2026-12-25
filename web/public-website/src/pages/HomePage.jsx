import { Link } from 'react-router-dom'
import { siteConfig } from 'shared-ui'

export function HomePage() {
  return (
    <div>
      <section className="bg-hero text-white">
        <div className="container py-16 sm:py-20">
          <div className="max-w-2xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-widest text-primary-200">
              {siteConfig.abn}
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {siteConfig.brandName}
            </h1>
            <p className="text-base text-primary-100 sm:text-lg">
              Week 2 layout scaffold featuring responsive navigation, accessible
              controls, and shared configuration. Replace placeholder copy and
              config values before launch.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/components"
                className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-primary-700 shadow-sm transition-colors hover:bg-primary-50 active:bg-primary-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-800"
              >
                View Components Demo
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-lg border border-primary-300/70 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-800"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <article className="rounded-2xl border border-secondary-200 bg-white p-6 shadow-card">
            <h2 className="text-lg font-semibold text-secondary-900">
              Services
            </h2>
            <p className="mt-2 text-sm text-secondary-600">
              Placeholder overview route ready for your service listings.
            </p>
            <Link
              to="/services"
              className="mt-4 inline-block rounded text-sm font-semibold text-primary-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              Go to Services
            </Link>
          </article>

          <article className="rounded-2xl border border-secondary-200 bg-white p-6 shadow-card">
            <h2 className="text-lg font-semibold text-secondary-900">
              Contact
            </h2>
            <p className="mt-2 text-sm text-secondary-600">
              Guildford contact details from shared config with a frontend-only
              inquiry form demo.
            </p>
            <Link
              to="/contact"
              className="mt-4 inline-block rounded text-sm font-semibold text-primary-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              Go to Contact
            </Link>
          </article>

          <article className="rounded-2xl border border-secondary-200 bg-white p-6 shadow-card">
            <h2 className="text-lg font-semibold text-secondary-900">
              Component Demo
            </h2>
            <p className="mt-2 text-sm text-secondary-600">
              Interactive showcase of Header, StickyCallButton, Footer,
              PrimaryButton, TextInput, and Modal.
            </p>
            <Link
              to="/components"
              className="mt-4 inline-block rounded text-sm font-semibold text-primary-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              Open /components
            </Link>
          </article>
        </div>
      </section>
    </div>
  )
}
