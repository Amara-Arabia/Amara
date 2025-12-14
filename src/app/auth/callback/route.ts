import { NextResponse, type NextRequest } from 'next/server'
import { getAppUrl } from '@/lib/config'
import { createRouteHandlerClient } from '@/lib/supabase/server'

/**
 * Force dynamic rendering for auth callback
 * This route must be dynamic as it handles runtime authentication callbacks
 */
export const dynamic = 'force-dynamic'

/**
 * Auth callback route handler
 * 
 * Handles the callback from Supabase magic link authentication.
 * 
 * Query parameters:
 * - code: Auth code from Supabase (required for success)
 * - error: Error code from Supabase (present on failure)
 * - error_description: Human-readable error description (optional)
 * 
 * Flow:
 * 1. If error is present → redirect to login with error details
 * 2. If code is present → exchange code for session → redirect to dashboard
 * 3. If neither → redirect to login with generic error
 */
export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')
  const error = requestUrl.searchParams.get('error')
  const errorDescription = requestUrl.searchParams.get('error_description')
  const appUrl = getAppUrl(request)

  // Handle Supabase auth errors
  if (error) {
    console.error('[Auth Callback] Error:', error, errorDescription)
    
    // Build redirect URL with error details
    const redirectUrl = new URL('/login', appUrl)
    redirectUrl.searchParams.set('error', 'auth_error')
    
    if (errorDescription) {
      // Encode error description for safe URL transmission
      redirectUrl.searchParams.set('reason', encodeURIComponent(errorDescription))
    } else {
      // Provide default error message based on error code
      const defaultMessage = getDefaultErrorMessage(error)
      redirectUrl.searchParams.set('reason', encodeURIComponent(defaultMessage))
    }
    
    return NextResponse.redirect(redirectUrl)
  }

  // Handle missing code
  if (!code) {
    console.error('[Auth Callback] No code or error parameter provided')
    const redirectUrl = new URL('/login', appUrl)
    redirectUrl.searchParams.set('error', 'auth_error')
    redirectUrl.searchParams.set(
      'reason',
      encodeURIComponent('Invalid authentication request. Please try again.')
    )
    return NextResponse.redirect(redirectUrl)
  }

  // Exchange code for session
  // CRITICAL: PKCE cookies must be available during code exchange
  // The code verifier is stored in cookies when the magic link is requested
  // and must be accessible when the callback happens
  try {
    // Create redirect response first
    const redirectResponse = NextResponse.redirect(new URL('/dashboard', appUrl))
    
    // Create Supabase client that reads cookies from request and writes to response
    const { supabase } = createRouteHandlerClient(request, redirectResponse)

    // Exchange the code for a session
    // This will use the PKCE code verifier from cookies
    const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)

    if (exchangeError) {
      console.error('[Auth Callback] Session exchange error:', exchangeError.message)
      console.error('[Auth Callback] Error code:', exchangeError.status)
      console.error('[Auth Callback] Available cookie names:', request.cookies.getAll().map(c => c.name).join(', '))
      
      // Check for missing PKCE cookies
      const cookieNames = request.cookies.getAll().map(c => c.name)
      const hasPkceCookies = cookieNames.some(name => 
        name.includes('code-verifier') || name.includes('pkce') || name.includes('code_verifier')
      )
      
      if (!hasPkceCookies) {
        console.error('[Auth Callback] PKCE cookies missing! This indicates the cookies were not set or not persisted.')
      }
      
      const redirectUrl = new URL('/login', appUrl)
      redirectUrl.searchParams.set('error', 'auth_error')
      redirectUrl.searchParams.set(
        'reason',
        encodeURIComponent(exchangeError.message || 'Failed to complete authentication.')
      )
      return NextResponse.redirect(redirectUrl)
    }

    // Success: redirect to dashboard with all cookies
    return redirectResponse
  } catch (err) {
    console.error('[Auth Callback] Unexpected error:', err)
    const redirectUrl = new URL('/login', appUrl)
    redirectUrl.searchParams.set('error', 'auth_error')
    redirectUrl.searchParams.set(
      'reason',
      encodeURIComponent('An unexpected error occurred. Please try again.')
    )
    return NextResponse.redirect(redirectUrl)
  }
}

/**
 * Get default error message based on Supabase error code
 */
function getDefaultErrorMessage(errorCode: string): string {
  const errorMessages: Record<string, string> = {
    invalid_token: 'The authentication link is invalid or has expired.',
    expired_token: 'The authentication link has expired. Please request a new one.',
    access_denied: 'Access was denied. Please try again.',
  }

  return errorMessages[errorCode] || 'Authentication failed. Please try again.'
}
