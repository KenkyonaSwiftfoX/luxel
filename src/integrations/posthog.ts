import posthog from 'posthog-js'

const projectToken = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN
const host = import.meta.env.VITE_PUBLIC_POSTHOG_HOST

if (typeof window !== 'undefined') {
  if (!projectToken || !host) {
    if (import.meta.env.DEV) {
      const missingVariable = projectToken
        ? 'VITE_PUBLIC_POSTHOG_HOST'
        : 'VITE_PUBLIC_POSTHOG_PROJECT_TOKEN'

      throw new Error(
        `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`,
      )
    }
  } else {
    posthog.init(projectToken, {
      api_host: host,
      capture_exceptions: true,
      capture_pageview: 'history_change',
      defaults: '2025-05-24',
      debug: import.meta.env.DEV,
    })
  }
}

export { posthog }
