import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.SENTRY_ENVIRONMENT,
  release: process.env.SENTRY_RELEASE,
  enabled: Boolean(process.env.SENTRY_DSN),
  sendDefaultPii: false,
  beforeSend(event) {
    delete event.user
    delete event.request
    delete event.breadcrumbs
    delete event.extra
    return event
  },
})
