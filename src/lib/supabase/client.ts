'use client'

import { createBrowserClient } from '@supabase/ssr'
import { supabaseUrl, supabaseAnonKey } from './env'

/**
 * Creates a properly configured Supabase browser client
 * with cookie-based PKCE + session storage.
 */
export function createClient() {
  return createBrowserClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name) {
        return document.cookie
          .split('; ')
          .find((row) => row.startsWith(name + '='))
          ?.split('=')[1]
      },
      set(name, value, options) {
        const opts = {
          path: '/',
          sameSite: 'lax',
          secure: false,
          ...options,
        }

        const cookieStr =
          `${name}=${value}; ` +
          `Path=${opts.path}; ` +
          `SameSite=${opts.sameSite}; ` +
          (opts.secure ? `Secure; ` : ``) +
          (opts.maxAge ? `Max-Age=${opts.maxAge}; ` : ``)

        document.cookie = cookieStr
      },
      remove(name, options) {
        document.cookie =
          `${name}=; Path=/; Max-Age=0; SameSite=lax; ` +
          (options?.secure ? 'Secure;' : '')
      },
    },
  })
}
