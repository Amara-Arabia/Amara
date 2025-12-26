/**
 * Centralized application configuration
 * Provides consistent URL handling across client and server contexts
 */

/**
 * Get the application URL
 * 
 * @returns The application URL - uses NEXT_PUBLIC_APP_URL env var if set,
 *          otherwise falls back to runtime detection
 * 
 * @example
 * // Client-side usage
 * const appUrl = getAppUrl()
 * 
 * @example
 * // Server-side usage
 * const appUrl = getAppUrl(request)
 */
export function getAppUrl(request?: { url: string } | URL | string): string {
  // If NEXT_PUBLIC_APP_URL is set, use it (for production)
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL
  }

  // Server-side: try to get from request
  if (request) {
    if (typeof request === 'string') {
      try {
        const url = new URL(request)
        return url.origin
      } catch {
        // Invalid URL string, fall through to default
      }
    } else if (request instanceof URL) {
      return request.origin
    } else if ('url' in request) {
      try {
        const url = new URL(request.url)
        return url.origin
      } catch {
        // Invalid URL, fall through to default
      }
    }
  }

  // Client-side: use window.location.origin
  if (typeof window !== 'undefined') {
    return window.location.origin
  }

  // Fallback for server-side without request context
  // Default to localhost for development
  return process.env.NODE_ENV === 'production'
    ? 'https://amara-arabia.ae' // Should be overridden by NEXT_PUBLIC_APP_URL
    : 'http://localhost:3000'
}

/**
 * Auth callback path
 */
export const AUTH_CALLBACK_PATH = '/auth/callback'

/**
 * Build the full auth callback URL
 * 
 * @param request - Optional request object or URL for server-side usage
 * @returns Full URL for auth callback
 */
export function getAuthCallbackUrl(
  request?: { url: string } | URL | string
): string {
  const baseUrl = getAppUrl(request)
  return `${baseUrl}${AUTH_CALLBACK_PATH}`
}

