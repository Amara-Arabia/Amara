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
 * Supabase project URL
 * Must be set as NEXT_PUBLIC_SUPABASE_URL in environment variables
 */
export const supabaseUrl = assertValue(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  'Missing environment variable: NEXT_PUBLIC_SUPABASE_URL'
)

/**
 * Supabase anonymous (public) key
 * Must be set as NEXT_PUBLIC_SUPABASE_ANON_KEY in environment variables
 */
export const supabaseAnonKey = assertValue(
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  'Missing environment variable: NEXT_PUBLIC_SUPABASE_ANON_KEY'
)

