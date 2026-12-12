import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.SENTRY_ENVIRONMENT,
  release: process.env.SENTRY_RELEASE,
  enabled: Boolean(process.env.SENTRY_DSN),
  sendDefaultPii: false,
  beforeSend(event) {
    return { ...event, user: undefined, request: undefined, breadcrumbs: undefined, extra: undefined }
  },
})
