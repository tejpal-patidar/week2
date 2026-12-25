import { useState } from 'react'
import {
  Header,
  Modal,
  PrimaryButton,
  STICKY_CALL_OFFSET_CLASS,
  TextInput,
  formatTelHref,
  siteConfig,
} from 'shared-ui'
import { NAV_LINKS } from '../config/navigation.js'

export function ComponentsDemoPage() {
  const [clickCount, setClickCount] = useState(0)
  const [previewActivePath, setPreviewActivePath] = useState('/services')
  const [demoName, setDemoName] = useState('')
  const [demoEmail, setDemoEmail] = useState('not-an-email')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalNote, setModalNote] = useState('')
  const [lastModalStatus, setLastModalStatus] = useState('Not opened yet')

  const handleCloseModal = (reason = 'Escape / backdrop / close button') => {
    setIsModalOpen(false)
    setLastModalStatus(`Closed via ${reason}`)
  }

  return (
    <div className="container space-y-10 py-10 sm:py-14">
      <section className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-secondary-900">
          Shared UI Components Demo
        </h1>
        <p className="max-w-3xl text-sm text-secondary-600 sm:text-base">
          Interactive showcase of all Week 2 layout and form components from{' '}
          <code className="rounded bg-secondary-200/70 px-1.5 py-0.5 font-mono text-xs text-secondary-900">
            web/shared-ui
          </code>
          . Tested at 375px, 768px, and 1280px viewports.
        </p>
      </section>

      <section className="space-y-4 rounded-2xl border border-secondary-200 bg-white p-6 shadow-card">
        <h2 className="text-xl font-semibold text-secondary-900">
          1. Site Config (Placeholders)
        </h2>
        <p className="text-sm text-secondary-600">
          All brand and contact values come from{' '}
          <code className="font-mono text-xs">
            web/shared-ui/src/config/siteConfig.js
          </code>
          . Replace these placeholders before launch.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[24rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-secondary-200 bg-secondary-50">
                <th className="px-3 py-2 font-semibold text-secondary-800">
                  Key
                </th>
                <th className="px-3 py-2 font-semibold text-secondary-800">
                  Current Value
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-100 font-mono text-xs">
              <tr>
                <td className="px-3 py-2 text-secondary-600">brandName</td>
                <td className="px-3 py-2 text-secondary-900">
                  {siteConfig.brandName}
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 text-secondary-600">logo.label</td>
                <td className="px-3 py-2 text-secondary-900">
                  {siteConfig.logo.label} (src: {String(siteConfig.logo.src)})
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 text-secondary-600">phone</td>
                <td className="px-3 py-2 text-secondary-900">
                  {siteConfig.phone} → {formatTelHref(siteConfig.phone)}
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 text-secondary-600">abn</td>
                <td className="px-3 py-2 text-secondary-900">
                  {siteConfig.abn}
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 text-secondary-600">address</td>
                <td className="px-3 py-2 text-secondary-900">
                  {siteConfig.address}
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 text-secondary-600">email</td>
                <td className="px-3 py-2 text-secondary-900">
                  {siteConfig.email}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-secondary-200 bg-white p-6 shadow-card">
        <h2 className="text-xl font-semibold text-secondary-900">2. Header</h2>
        <p className="text-sm text-secondary-600">
          The live sticky Header sits at the top of this page. Below is an
          embedded preview demonstrating the <code className="font-mono text-xs">activePath</code> prop and mobile menu button (resize below 768px to test the hamburger toggle; press Escape to close).
        </p>
        <div className="flex flex-wrap gap-2">
          {NAV_LINKS.map((link) => (
            <button
              key={link.to}
              type="button"
              onClick={() => setPreviewActivePath(link.to)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                previewActivePath === link.to
                  ? 'border-primary-600 bg-primary-50 text-primary-700'
                  : 'border-secondary-300 bg-white text-secondary-700 hover:bg-secondary-50'
              }`}
            >
              Active: {link.label}
            </button>
          ))}
        </div>
        <div className="overflow-hidden rounded-xl border border-secondary-200">
          <Header
            brandName={siteConfig.brandName}
            logo={siteConfig.logo}
            navLinks={NAV_LINKS}
            activePath={previewActivePath}
            ariaLabel="Header preview navigation"
            className="static"
          />
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-secondary-200 bg-white p-6 shadow-card">
        <h2 className="text-xl font-semibold text-secondary-900">
          3. PrimaryButton
        </h2>
        <p className="text-sm text-secondary-600">
          Uses the <code className="font-mono text-xs">label</code> prop and
          preset <code className="font-mono text-xs">primary</code> tokens with
          hover, <code className="font-mono text-xs">focus-visible</code>, and
          disabled states.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <PrimaryButton
            label={`Click Me (${clickCount})`}
            onClick={() => setClickCount((c) => c + 1)}
          />
          <PrimaryButton label="Disabled State" disabled />
          <PrimaryButton label="Reset Counter" onClick={() => setClickCount(0)} />
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-secondary-200 bg-white p-6 shadow-card">
        <h2 className="text-xl font-semibold text-secondary-900">
          4. TextInput
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <TextInput
            label="Standard Input"
            name="demo-standard"
            placeholder="Enter a value..."
            helperText="Helper text is linked via aria-describedby."
          />
          <TextInput
            label="Required Input"
            name="demo-required"
            placeholder="Required field"
            value={demoName}
            onChange={(e) => setDemoName(e.target.value)}
            required
          />
          <TextInput
            label="Error State"
            name="demo-error"
            type="email"
            value={demoEmail}
            onChange={(e) => setDemoEmail(e.target.value)}
            placeholder="name@example.com"
            required
            error="Please enter a valid email address."
          />
          <TextInput
            label="Disabled Input"
            name="demo-disabled"
            placeholder="Cannot edit"
            disabled
          />
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-secondary-200 bg-white p-6 shadow-card">
        <h2 className="text-xl font-semibold text-secondary-900">5. Modal</h2>
        <p className="text-sm text-secondary-600">
          Closes via <kbd className="rounded border px-1.5 py-0.5 font-mono text-xs">Escape</kbd>,
          the close button, or clicking the backdrop. Focus is trapped inside
          while open and restored to the trigger button when closed.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <PrimaryButton
            label="Open Demo Modal"
            onClick={() => setIsModalOpen(true)}
          />
          <span className="text-xs text-secondary-600" aria-live="polite">
            Status: {lastModalStatus}
          </span>
        </div>

        <Modal
          isOpen={isModalOpen}
          onClose={() => handleCloseModal('Escape, backdrop, or close button')}
          title="Accessible Focus-Trapped Modal"
        >
          <div className="space-y-4">
            <p>
              Press <kbd className="rounded border px-1 py-0.5 font-mono text-xs">Tab</kbd>{' '}
              and{' '}
              <kbd className="rounded border px-1 py-0.5 font-mono text-xs">Shift+Tab</kbd>{' '}
              to verify focus cycles only within this dialog.
            </p>
            <TextInput
              label="Sample Note"
              name="modal-note"
              placeholder="Type inside the modal..."
              value={modalNote}
              onChange={(e) => setModalNote(e.target.value)}
            />
            <div className="flex flex-wrap justify-end gap-3 pt-2">
              <PrimaryButton
                label="Confirm & Close"
                onClick={() => handleCloseModal('Confirm button')}
              />
            </div>
          </div>
        </Modal>
      </section>

      <section className="space-y-2 rounded-2xl border border-secondary-200 bg-white p-6 shadow-card">
        <h2 className="text-xl font-semibold text-secondary-900">
          6. StickyCallButton &amp; 7. Footer
        </h2>
        <p className="text-sm text-secondary-600">
          The live <code className="font-mono text-xs">StickyCallButton</code> is
          fixed at the bottom using{' '}
          <code className="font-mono text-xs">{formatTelHref(siteConfig.phone)}</code>
          . The layout wrapper applies{' '}
          <code className="font-mono text-xs">{STICKY_CALL_OFFSET_CLASS}</code>{' '}
          so scrolling to the bottom shows the full <code className="font-mono text-xs">Footer</code> (brand and Guildford ABN placeholder) without anything hidden behind the button.
        </p>
      </section>
    </div>
  )
}
