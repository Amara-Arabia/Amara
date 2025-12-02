import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import type { User, Session } from '@supabase/supabase-js'
import type { UserType } from '@/lib/auth-types'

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

/**
 * Check if an email belongs to Amara Staff
 * 
 * This function determines if a user is Amara Staff by checking:
 * 1. Email domain (if AMARA_STAFF_EMAIL_DOMAIN env var is set)
 * 2. User metadata role (if user object is provided)
 * 3. Profiles table role (if user object is provided and profiles table exists)
 * 
 * @param email - The email address to check
 * @param user - Optional authenticated user object for role checking
 * @returns true if the user is Amara Staff, false otherwise
 * 
 * @example
 * ```tsx
 * // Check by email only (before authentication)
 * const isStaff = await isAmaraStaff('user@amara-arabia.ae')
 * 
 * // Check with authenticated user (more accurate)
 * const user = await getUser()
 * if (user) {
 *   const isStaff = await isAmaraStaff(user.email, user)
 * }
 * ```
 */
export async function isAmaraStaff(
  email: string,
  user?: User | null
): Promise<boolean> {
  // Check email domain if configured
  const staffDomain = process.env.NEXT_PUBLIC_AMARA_STAFF_EMAIL_DOMAIN
  if (staffDomain && email.toLowerCase().endsWith(`@${staffDomain.toLowerCase()}`)) {
    return true
  }

  // If user object is provided, check metadata and profiles
  if (user) {
    // Check user_metadata first
    const userRole = user.user_metadata?.role
    if (userRole === 'staff' || userRole === 'admin') {
      return true
    }

    // Fallback: check profiles table if it exists
    const supabase = await createClient()
    try {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (!error && profile) {
        const profileRole = profile.role
        if (profileRole === 'staff' || profileRole === 'admin') {
          return true
        }
      }
    } catch {
      // Profiles table might not exist, ignore error
    }
  }

  return false
}

/**
 * Get the user type (staff or client)
 * 
 * @param email - The email address to check
 * @param user - Optional authenticated user object for role checking
 * @returns 'staff' if Amara Staff, 'client' otherwise
 * 
 * @example
 * ```tsx
 * const userType = await getUserType('user@example.com')
 * // Returns 'client'
 * 
 * const user = await getUser()
 * if (user) {
 *   const userType = await getUserType(user.email, user)
 *   // Returns 'staff' or 'client'
 * }
 * ```
 */
export async function getUserType(
  email: string,
  user?: User | null
): Promise<UserType> {
  const isStaff = await isAmaraStaff(email, user)
  return isStaff ? 'staff' : 'client'
}


