import { useState } from 'react'
import {
  Modal,
  PrimaryButton,
  TextInput,
  formatTelHref,
  siteConfig,
} from 'shared-ui'

const EMPTY_FORM = {
  fullName: '',
  email: '',
  phone: '',
}

export function ContactPage() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [isSubmittedModalOpen, setIsSubmittedModalOpen] = useState(false)

  const handleChange = (field) => (event) => {
    const value = event.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.'
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Email address is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors({})
    setIsSubmittedModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsSubmittedModalOpen(false)
    setForm(EMPTY_FORM)
  }

  return (
    <div className="container py-12 sm:py-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-secondary-900">
              Contact
            </h1>
            <p className="text-sm text-secondary-600 sm:text-base">
              Frontend-only contact page wired to the shared placeholder config.
              Submitting the form validates inputs locally and opens a
              confirmation modal without calling any API.
            </p>
          </div>

          <dl className="space-y-4 rounded-2xl border border-secondary-200 bg-white p-6 text-sm shadow-card">
            <div>
              <dt className="font-semibold text-secondary-900">Brand</dt>
              <dd className="text-secondary-600">{siteConfig.brandName}</dd>
            </div>
            <div>
              <dt className="font-semibold text-secondary-900">ABN</dt>
              <dd className="font-mono text-xs text-secondary-600">
                {siteConfig.abn}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-secondary-900">Address</dt>
              <dd className="break-words text-secondary-600">
                {siteConfig.address}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-secondary-900">Phone</dt>
              <dd>
                <a
                  href={formatTelHref(siteConfig.phone)}
                  className="rounded text-primary-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                >
                  {siteConfig.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-secondary-900">Email</dt>
              <dd className="break-all">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="rounded text-primary-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                >
                  {siteConfig.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 rounded-2xl border border-secondary-200 bg-white p-6 shadow-card"
        >
          <h2 className="text-lg font-semibold text-secondary-900">
            Send an Enquiry (Demo)
          </h2>

          <TextInput
            label="Full Name"
            name="fullName"
            placeholder="Enter your name"
            value={form.fullName}
            onChange={handleChange('fullName')}
            required
            error={errors.fullName}
          />

          <TextInput
            label="Email Address"
            name="email"
            type="email"
            placeholder="name@example.com"
            value={form.email}
            onChange={handleChange('email')}
            required
            error={errors.email}
          />

          <TextInput
            label="Phone Number"
            name="phone"
            type="tel"
            placeholder={siteConfig.phone}
            value={form.phone}
            onChange={handleChange('phone')}
            helperText="Optional callback number (frontend demo only)."
          />

          <PrimaryButton type="submit" label="Submit Enquiry" />
        </form>
      </div>

      <Modal
        isOpen={isSubmittedModalOpen}
        onClose={handleCloseModal}
        title="Enquiry Preview (Frontend Only)"
      >
        <p className="mb-4">
          No backend or API call was made. Form validation passed with the
          values below:
        </p>
        <ul className="mb-6 space-y-1 rounded-lg bg-secondary-50 p-3 font-mono text-xs text-secondary-800">
          <li>Name: {form.fullName}</li>
          <li>Email: {form.email}</li>
          <li>Phone: {form.phone || '(not provided)'}</li>
        </ul>
        <div className="flex justify-end">
          <PrimaryButton label="Close" onClick={handleCloseModal} />
        </div>
      </Modal>
    </div>
  )
}
