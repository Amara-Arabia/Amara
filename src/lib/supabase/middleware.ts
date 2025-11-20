import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { supabaseUrl, supabaseAnonKey } from './env'

/**
 * Update session middleware for Supabase auth
 * 
 * This middleware:
 * - Refreshes the user session automatically
 * - Protects routes under /dashboard
 * - Redirects unauthenticated users to /login
 * 
 * @param request - The incoming Next.js request
 * @returns NextResponse with updated session cookies
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(key: string) {
        return request.cookies.get(key)?.value
      },
      set(key: string, value: string, options) {
        // Update request cookies
        request.cookies.set(key, value)
        // Recreate response to include cookie updates
        supabaseResponse = NextResponse.next({ request })
        // Set cookie on response with proper attributes for localhost
        supabaseResponse.cookies.set(key, value, {
          ...options,
          sameSite: 'lax' as const,
          path: '/',
          secure: process.env.NODE_ENV === 'production',
        })
      },
      remove(key: string, options) {
        // Remove from request
        request.cookies.delete(key)
        // Recreate response
        supabaseResponse = NextResponse.next({ request })
        // Remove from response
        supabaseResponse.cookies.delete(key)
      },
    },
  })

  // IMPORTANT: Avoid writing any logic between createServerClient and
  // supabase.auth.getUser(). A simple mistake could make it very hard to debug
  // issues with users being randomly logged out.

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  // Check if user exists and session is valid
  // Supabase sessions persist for 24 hours by default via refresh tokens in cookies
  const isAuthenticated = user && !error

  // Only protect /dashboard routes
  // Middleware matcher already excludes /login, /auth, etc.
  if (!isAuthenticated && request.nextUrl.pathname.startsWith('/dashboard')) {
    // No user or expired session - redirect to login page
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    url.searchParams.set('error', 'unauthorized')
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}
