'use client'

import { Button } from '@/components/button'
import { GradientPearl } from '@/components/gradient'
import { Link } from '@/components/link'
import { Mark } from '@/components/logo'
import { Field, Input, Label, Radio, RadioGroup } from '@headlessui/react'
import { clsx } from 'clsx'
import { useState, useEffect, useMemo, Suspense } from 'react'
import { createClient } from '@/lib/supabase/client'
import { getAuthCallbackUrl } from '@/lib/config'
import { useSearchParams } from 'next/navigation'
import type { AuthMessage, LoginQueryParams, AuthMethod } from '@/lib/auth-types'

function LoginForm() {
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [authMethod, setAuthMethod] = useState<AuthMethod>('magic_link')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [message, setMessage] = useState<AuthMessage | null>(null)
  const searchParams = useSearchParams()
  const error = searchParams.get('error') as LoginQueryParams['error'] | null
  const reason = searchParams.get('reason') ?? undefined

  // Check if email suggests staff user (client-side check for immediate UI feedback)
  const isStaffEmail = useMemo(() => {
    if (!email) return false
    const staffDomain = process.env.NEXT_PUBLIC_AMARA_STAFF_EMAIL_DOMAIN
    if (staffDomain) {
      return email.toLowerCase().endsWith(`@${staffDomain.toLowerCase()}`)
    }
    // Default: check for common staff domains
    return email.toLowerCase().endsWith('@amara-arabia.ae')
  }, [email])

  // Determine if password option should be available
  const canUsePassword = isStaffEmail

  // Show unauthorized error if redirected from protected route
  const unauthorizedError = error === 'unauthorized'
  const authError = error === 'auth_error'

  // Display error from query params on mount
  useEffect(() => {
    if (authError) {
      const errorMessage = reason
        ? decodeURIComponent(reason)
        : 'Authentication failed. Please try again.'
      setMessage({ type: 'error', text: errorMessage })
    }
  }, [authError, reason])

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    try {
      const supabase = createClient()
      const callbackUrl = getAuthCallbackUrl()
      const { error: signInError } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: callbackUrl,
        },
      })

      if (signInError) {
        setMessage({ type: 'error', text: signInError.message })
        setIsLoading(false)
      } else {
        setMessage({
          type: 'success',
          text: 'Check your email for the magic link to sign in.',
        })
        setIsLoading(false)
        // Clear email field on success
        setEmail('')
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text: 'An unexpected error occurred. Please try again.',
      })
      setIsLoading(false)
    }
  }

  const handlePasswordSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    // Prevent clients from using password auth
    if (!canUsePassword) {
      setMessage({
        type: 'error',
        text: 'Password sign-in is only available for Amara Staff. Please use magic link instead.',
      })
      setIsLoading(false)
      return
    }

    try {
      const supabase = createClient()
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (signInError) {
        // Provide user-friendly error messages
        let errorMessage = signInError.message
        if (signInError.message.includes('Invalid login credentials')) {
          errorMessage = 'Invalid email or password. Please try again.'
        } else if (signInError.message.includes('Email not confirmed')) {
          errorMessage = 'Please verify your email address before signing in.'
        } else if (signInError.message.includes('Too many requests')) {
          errorMessage = 'Too many sign-in attempts. Please try again later.'
        }
        setMessage({ type: 'error', text: errorMessage })
        setIsLoading(false)
      } else {
        // Success - redirect will happen automatically via middleware
        // But we can show a success message briefly
        setMessage({
          type: 'success',
          text: 'Signing you in...',
        })
        // Redirect will be handled by Supabase session
        window.location.href = '/dashboard'
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text: 'An unexpected error occurred. Please try again.',
      })
      setIsLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    if (authMethod === 'password') {
      handlePasswordSignIn(e)
    } else {
      handleMagicLink(e)
    }
  }

  // Reset password field when switching to magic link
  useEffect(() => {
    if (authMethod === 'magic_link') {
      setPassword('')
    }
  }, [authMethod])

  // Reset auth method to magic_link if email changes and no longer suggests staff
  useEffect(() => {
    if (!canUsePassword && authMethod === 'password') {
      setAuthMethod('magic_link')
      setPassword('')
    }
  }, [canUsePassword, authMethod])

  return (
    <main className="overflow-hidden bg-gray-50">
      <GradientPearl />
      <div className="isolate flex min-h-dvh items-center justify-center p-6 lg:p-8">
        <div className="w-full max-w-md rounded-xl bg-white shadow-md ring-1 ring-black/5">
          <form onSubmit={handleSubmit} className="p-7 sm:p-11">
            <div className="flex items-start">
              <Link href="/" title="Home">
                <Mark className="h-9 fill-black" />
              </Link>
            </div>
            <h1 className="mt-8 text-base/6 font-medium">Welcome back!</h1>
            <p className="mt-1 text-sm/5 text-gray-600">
              {unauthorizedError
                ? 'Please sign in to access the dashboard.'
                : 'Sign in to your account to continue.'}
            </p>
            {unauthorizedError && !message && (
              <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800 ring-1 ring-red-200">
                Unauthorized access. Please sign in to continue.
              </div>
            )}
            {message && (
              <div
                className={clsx(
                  'mt-4 rounded-lg p-3 text-sm ring-1',
                  message.type === 'success'
                    ? 'bg-green-50 text-green-800 ring-green-200'
                    : 'bg-red-50 text-red-800 ring-red-200'
                )}
              >
                {message.text}
              </div>
            )}

            {/* Auth Method Selection - Only show if password is available */}
            {canUsePassword && (
              <div className="mt-8">
                <Label className="text-sm/5 font-medium mb-3 block">
                  Sign in method
                </Label>
                <RadioGroup
                  value={authMethod}
                  onChange={(value) => setAuthMethod(value as AuthMethod)}
                  className="flex gap-4"
                >
                  <Radio
                    value="magic_link"
                    className={clsx(
                      'flex items-center gap-2 cursor-pointer',
                      'data-checked:font-medium',
                      'disabled:opacity-50 disabled:cursor-not-allowed'
                    )}
                    disabled={isLoading}
                  >
                    <div
                      className={clsx(
                        'h-4 w-4 rounded-full border-2 border-gray-300',
                        'data-checked:border-black data-checked:bg-black',
                        'data-checked:ring-2 data-checked:ring-black/20'
                      )}
                    />
                    <span className="text-sm">Magic Link</span>
                  </Radio>
                  <Radio
                    value="password"
                    className={clsx(
                      'flex items-center gap-2 cursor-pointer',
                      'data-checked:font-medium',
                      'disabled:opacity-50 disabled:cursor-not-allowed'
                    )}
                    disabled={isLoading}
                  >
                    <div
                      className={clsx(
                        'h-4 w-4 rounded-full border-2 border-gray-300',
                        'data-checked:border-black data-checked:bg-black',
                        'data-checked:ring-2 data-checked:ring-black/20'
                      )}
                    />
                    <span className="text-sm">Password</span>
                  </Radio>
                </RadioGroup>
              </div>
            )}

            <Field className="mt-8 space-y-3">
              <Label className="text-sm/5 font-medium">Email</Label>
              <Input
                required
                autoFocus
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                className={clsx(
                  'block w-full rounded-lg border border-transparent shadow-sm ring-1 ring-black/10',
                  'px-[calc(--spacing(2)-1px)] py-[calc(--spacing(1.5)-1px)] text-base/6 sm:text-sm/6',
                  'data-focus:outline-2 data-focus:-outline-offset-1 data-focus:outline-black',
                  'disabled:opacity-50 disabled:cursor-not-allowed'
                )}
              />
            </Field>

            {/* Password Field - Only show for password auth method */}
            {authMethod === 'password' && (
              <Field className="mt-6 space-y-3">
                <Label className="text-sm/5 font-medium">Password</Label>
                <Input
                  required
                  type="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className={clsx(
                    'block w-full rounded-lg border border-transparent shadow-sm ring-1 ring-black/10',
                    'px-[calc(--spacing(2)-1px)] py-[calc(--spacing(1.5)-1px)] text-base/6 sm:text-sm/6',
                    'data-focus:outline-2 data-focus:-outline-offset-1 data-focus:outline-black',
                    'disabled:opacity-50 disabled:cursor-not-allowed'
                  )}
                />
              </Field>
            )}

            <div className="mt-8">
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading
                  ? authMethod === 'password'
                    ? 'Signing in...'
                    : 'Sending...'
                  : authMethod === 'password'
                    ? 'Sign in'
                    : 'Send magic link'}
              </Button>
            </div>
          </form>
          <div className="m-1.5 rounded-lg bg-gray-50 py-4 text-center text-sm/5 ring-1 ring-black/5">
            Not a member?{' '}
            <Link href="#" className="font-medium hover:text-gray-600">
              Contact us to get started
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}

export default function Login() {
  return (
    <Suspense fallback={
      <main className="overflow-hidden bg-gray-50">
        <GradientPearl />
        <div className="isolate flex min-h-dvh items-center justify-center p-6 lg:p-8">
          <div className="w-full max-w-md rounded-xl bg-white shadow-md ring-1 ring-black/5 p-7 sm:p-11">
            <div className="flex items-start">
              <Link href="/" title="Home">
                <Mark className="h-9 fill-black" />
              </Link>
            </div>
            <h1 className="mt-8 text-base/6 font-medium">Welcome back!</h1>
            <p className="mt-1 text-sm/5 text-gray-600">Loading...</p>
          </div>
        </div>
      </main>
    }>
      <LoginForm />
    </Suspense>
  )
}
