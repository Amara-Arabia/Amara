import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import type { User, Session } from '@supabase/supabase-js'

/**
 * Get the current authenticated user
 * 
 * This function fetches the user from the session without requiring authentication.
 * Returns null if no user is authenticated.
 * 
 * Use this in Server Components or Route Handlers to check if a user is logged in
 * without triggering a redirect.
 * 
 * @returns The authenticated user, or null if not authenticated
 * 
 * @example
 * ```tsx
 * const user = await getUser()
 * if (user) {
 *   // User is authenticated
 * }
 * ```
 */
export async function getUser(): Promise<User | null> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user
}

/**
 * Get the current session
 * 
 * This function fetches the session without requiring authentication.
 * Returns null if no session exists.
 * 
 * Use this when you need session data (expires_at, access_token, etc.)
 * in addition to user information.
 * 
 * @returns The current session, or null if no session exists
 * 
 * @example
 * ```tsx
 * const session = await getSession()
 * if (session) {
 *   // Session exists, expires at session.expires_at
 * }
 * ```
 */
export async function getSession(): Promise<Session | null> {
  const supabase = await createClient()
  const {
    data: { session },
  } = await supabase.auth.getSession()
  return session
}

/**
 * Require authentication - redirects to login if not authenticated
 * 
 * This function ensures the current user is authenticated.
 * If no user is found, it redirects to /login?error=unauthorized.
 * 
 * Use this in Server Components or Route Handlers that require authentication.
 * 
 * @returns The authenticated user (never null - redirects if unauthenticated)
 * 
 * @example
 * ```tsx
 * // In a Server Component
 * const user = await requireAuth()
 * // User is guaranteed to be authenticated here
 * ```
 */
export async function requireAuth(): Promise<User> {
  const user = await getUser()
  if (!user) {
    redirect('/login?error=unauthorized')
  }
  return user
}

/**
 * Require admin role - redirects if user is not admin
 * 
 * This function checks if the authenticated user has admin privileges.
 * Role is checked in the following order:
 * 1. user.user_metadata.role === 'admin'
 * 2. profiles.role === 'admin' (if profiles table exists)
 * 
 * If the user is not admin, redirects to /dashboard?error=insufficient_permissions.
 * 
 * Note: This function calls requireAuth() first, so user is guaranteed to be authenticated.
 * 
 * @returns The authenticated admin user
 * 
 * @example
 * ```tsx
 * // In an admin-only route
 * const adminUser = await requireAdmin()
 * // User is guaranteed to be an admin here
 * ```
 */
export async function requireAdmin(): Promise<User> {
  // First ensure user is authenticated
  const user = await requireAuth()

  // Check user_metadata first (fastest path)
  const userRole = user.user_metadata?.role
  if (userRole === 'admin') {
    return user
  }

  // Fallback: check profiles table if it exists
  const supabase = await createClient()
  try {
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    // If table exists and query succeeded
    if (!error && profile?.role === 'admin') {
      return user
    }

    // If table exists but role is not admin, or query failed with a non-existence error
    // Redirect to dashboard with insufficient permissions error
    redirect('/dashboard?error=insufficient_permissions')
  } catch (error) {
    // If profiles table doesn't exist or query failed unexpectedly
    // Check user_metadata one more time as final fallback
    if (userRole !== 'admin') {
      redirect('/dashboard?error=insufficient_permissions')
    }
    return user
  }
}

/**
 * Sign out the current user
 * 
 * This function signs out the user and redirects to the login page.
 * 
 * Use this in Server Actions or Route Handlers to handle logout.
 * 
 * @returns Never returns - redirects to /login
 * 
 * @example
 * ```tsx
 * // In a Server Action
 * export async function logoutAction() {
 *   await signOut()
 * }
 * ```
 */
export async function signOut(): Promise<never> {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}


