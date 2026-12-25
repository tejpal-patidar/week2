import { useNavigate } from 'react-router-dom'
import { PrimaryButton } from 'shared-ui'

const PLACEHOLDER_SERVICES = [
  {
    id: 'service-1',
    title: '[Service 1 Placeholder]',
    summary: 'Replace with a short description of this service.',
  },
  {
    id: 'service-2',
    title: '[Service 2 Placeholder]',
    summary: 'Replace with a short description of this service.',
  },
  {
    id: 'service-3',
    title: '[Service 3 Placeholder]',
    summary: 'Replace with a short description of this service.',
  },
]

export function ServicesPage() {
  const navigate = useNavigate()

  return (
    <div className="container py-12 sm:py-16">
      <div className="max-w-2xl space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-secondary-900">
          Services
        </h1>
        <p className="text-sm text-secondary-600 sm:text-base">
          Placeholder layout for your services catalog. No real service details
          have been invented.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {PLACEHOLDER_SERVICES.map((service) => (
          <article
            key={service.id}
            className="flex flex-col justify-between rounded-2xl border border-secondary-200 bg-white p-6 shadow-card"
          >
            <div>
              <h2 className="text-lg font-semibold text-secondary-900">
                {service.title}
              </h2>
              <p className="mt-2 text-sm text-secondary-600">
                {service.summary}
              </p>
            </div>
            <div className="mt-6">
              <PrimaryButton
                label="Enquire"
                onClick={() => navigate('/contact')}
              />
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
