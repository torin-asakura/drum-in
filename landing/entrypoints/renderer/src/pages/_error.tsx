import * as Sentry from '@sentry/nextjs'
import NextError from 'next/error'
import type { NextPageContext } from 'next'

const ErrorPage = ({ statusCode }: { statusCode: number }) => (
  <NextError statusCode={statusCode} />
)

ErrorPage.getInitialProps = async (context: NextPageContext) => {
  await Sentry.captureUnderscoreErrorException(context)
  return NextError.getInitialProps(context)
}

export default ErrorPage
