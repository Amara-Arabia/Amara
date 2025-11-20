import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { type NextRequest, NextResponse } from 'next/server'
import { supabaseUrl, supabaseAnonKey } from './env'

/**
 * Create a Supabase client for use in server components
 * 
 * This client reads and writes cookies using Next.js cookies() API.
 * It automatically handles session management and token refresh.
 * 
 * Note: The `set` method may throw when called from Server Components,
 * which is expected behavior since middleware handles session refresh.
 * 
 * @returns Supabase client instance
 * 
 * @example
 * ```tsx
 * import { createClient } from '@/lib/supabase/server'
 * 
 * const supabase = await createClient()
 * const { data: { user } } = await supabase.auth.getUser()
 * ```
 */
export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(key: string) {
        return cookieStore.get(key)?.value
      },
      set(key: string, value: string, options) {
        try {
          cookieStore.set(key, value, {
            ...options,
            // Ensure cookies work on localhost
            sameSite: 'lax' as const,
            path: '/',
            // Only set Secure in production (HTTPS)
            secure: process.env.NODE_ENV === 'production',
          })
        } catch {
          // The `set` method was called from a Server Component.
          // This is expected - middleware handles session refresh for protected routes.
        }
      },
      remove(key: string, options) {
        try {
          cookieStore.delete(key)
        } catch {
          // The `remove` method was called from a Server Component.
          // This is expected - middleware handles session refresh for protected routes.
        }
      },
    },
  })
}

/**
 * Create a Supabase client for use in route handlers (API routes, auth callbacks)
 * 
 * This client reads and writes cookies directly from the NextRequest object.
 * This is required for proper PKCE cookie handling in auth callbacks.
 * 
 * @param request - The Next.js request object
 * @param response - Optional NextResponse to set cookies on
 * @returns Object with supabase client and response
 * 
 * @example
 * ```tsx
 * import { createRouteHandlerClient } from '@/lib/supabase/server'
 * 
 * export async function GET(request: NextRequest) {
 *   const { supabase, response } = createRouteHandlerClient(request)
 *   const { data } = await supabase.auth.getUser()
 *   return response
 * }
 * ```
 */
export function createRouteHandlerClient(
  request: NextRequest,
  response?: NextResponse
) {
  const responseObj = response || NextResponse.next({ request })

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(key: string) {
        return request.cookies.get(key)?.value
      },
      set(key: string, value: string, options) {
        // Update request cookies
        request.cookies.set(key, value)
        // Set cookie on response with proper attributes for localhost
        responseObj.cookies.set(key, value, {
          ...options,
          sameSite: 'lax' as const,
          path: '/',
          secure: process.env.NODE_ENV === 'production',
        })
      },
      remove(key: string, options) {
        // Remove from request
        request.cookies.delete(key)
        // Remove from response
        responseObj.cookies.delete(key)
      },
    },
  })

  return { supabase, response: responseObj }
}
