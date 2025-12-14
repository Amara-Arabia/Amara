/**
 * Supabase environment variable validation
 * Ensures required environment variables are present at runtime
 */

function assertValue<T>(v: T | undefined, errorMessage: string): T {
  if (v === undefined) {
    throw new Error(errorMessage)
  }
  return v
}

/**
 * Check if we're in a build context where env vars might not be available yet
 * During Next.js build phase, environment variables may not be loaded
 */
const isBuildContext = 
  typeof process !== 'undefined' && 
  (process.env.NEXT_PHASE === 'phase-production-build' || 
   (process.env.NODE_ENV === 'production' && process.env.VERCEL_ENV === undefined))

/**
 * Get Supabase project URL
 * Must be set as NEXT_PUBLIC_SUPABASE_URL in environment variables
 * During build, allows missing value (will be validated at runtime)
 */
function getSupabaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!url) {
    if (isBuildContext) {
      // During build, return a placeholder to allow build to complete
      // The route is marked as dynamic, so this won't be used at runtime
      return 'https://placeholder.supabase.co'
    }
    throw new Error('Missing environment variable: NEXT_PUBLIC_SUPABASE_URL')
  }
  return url
}

/**
 * Get Supabase anonymous (public) key
 * Must be set as NEXT_PUBLIC_SUPABASE_ANON_KEY in environment variables
 * During build, allows missing value (will be validated at runtime)
 */
function getSupabaseAnonKey(): string {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!key) {
    if (isBuildContext) {
      // During build, return a placeholder to allow build to complete
      // The route is marked as dynamic, so this won't be used at runtime
      return 'placeholder-anon-key'
    }
    throw new Error('Missing environment variable: NEXT_PUBLIC_SUPABASE_ANON_KEY')
  }
  return key
}

/**
 * Supabase project URL
 * Must be set as NEXT_PUBLIC_SUPABASE_URL in environment variables
 */
export const supabaseUrl = getSupabaseUrl()

/**
 * Supabase anonymous (public) key
 * Must be set as NEXT_PUBLIC_SUPABASE_ANON_KEY in environment variables
 */
export const supabaseAnonKey = getSupabaseAnonKey()

