'use client'

import { Button } from '@/components/button'
import { GradientPearl } from '@/components/gradient'
import { Link } from '@/components/link'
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
  const [showContactEmail, setShowContactEmail] = useState<boolean>(false)
  const searchParams = useSearchParams()
  const error = searchParams.get('error') as LoginQueryParams['error'] | null
  const reason = searchParams.get('reason') ?? undefined

  // Brand tokens (email-matching)
  const BRAND = {
    crimson: '#770F25',
    gold: '#C6A664',
    bg: '#F9F9F9',
    border: '#EAEAEA',
    footerBg: '#F4F4F4',
    muted: '#666666',
  }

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
        options: { emailRedirectTo: callbackUrl },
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
        setEmail('')
      }
    } catch {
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
        setMessage({ type: 'success', text: 'Signing you in...' })
        window.location.href = '/dashboard'
      }
    } catch {
      setMessage({
        type: 'error',
        text: 'An unexpected error occurred. Please try again.',
      })
      setIsLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    if (authMethod === 'password') return handlePasswordSignIn(e)
    return handleMagicLink(e)
  }

  // Reset password field when switching to magic link
  useEffect(() => {
    if (authMethod === 'magic_link') setPassword('')
  }, [authMethod])

  // Reset auth method to magic_link if email changes and no longer suggests staff
  useEffect(() => {
    if (!canUsePassword && authMethod === 'password') {
      setAuthMethod('magic_link')
      setPassword('')
    }
  }, [canUsePassword, authMethod])

  return (
    <main
      className="min-h-dvh overflow-hidden"
      style={{
        backgroundColor: BRAND.bg,
        fontFamily: 'Tahoma, Arial, sans-serif',
      }}
    >
      <GradientPearl />

      <div className="isolate flex min-h-dvh items-center justify-center p-6 lg:p-8">
        {/* Outer card matches email container */}
        <div
          className="w-full max-w-md overflow-hidden rounded-xl bg-white shadow-sm"
          style={{
            border: `1px solid ${BRAND.border}`,
          }}
        >
          {/* Brand header (AMARA block) */}
          <div className="px-7 pt-7 sm:px-11 sm:pt-10">
            <div className="flex justify-center">
              <Link href="/" title="Home" className="inline-flex items-center gap-3">
                <img
                  src="/amara_flower_icon.png"
                  alt="Amara"
                  className="h-40 w-auto"
                />
              </Link>
            </div>

           

            {/* Hero panel like email internal block */}
            <div
              className="mt-6 rounded-xl px-5 py-6 text-center"
              style={{ backgroundColor: BRAND.gold }}
            >
              <div
                style={{
                  fontSize: 18,
                  lineHeight: '18px',
                  color: '#ffffff',
                  opacity: 0.65,
                  marginBottom: 10,
                  fontWeight: 700,
                }}
              >
                ✦
              </div>

              <div
                style={{
                  fontSize: 16,
                  lineHeight: '22px',
                  color: '#ffffff',
                  fontWeight: 700,
                  marginBottom: 10,
                }}
              >
                {unauthorizedError ? 'Sign in required' : 'Sign In'}
              </div>

              <div
                style={{
                  fontSize: 12,
                  lineHeight: '18px',
                  color: '#ffffff',
                  marginBottom: 0,
                }}
              >
                {unauthorizedError
                  ? 'Please sign in to access the dashboard.'
                  : 'Enter your email address below to receive your login link.'}
              </div>
            </div>

            {/* Messages */}
            {unauthorizedError && !message && (
              <div
                className="mt-4 rounded-lg px-4 py-3 text-center"
                style={{
                  border: `1px solid ${BRAND.border}`,
                  backgroundColor: '#fff',
                  color: BRAND.crimson,
                  fontSize: 12,
                  lineHeight: '18px',
                }}
              >
                Unauthorized access. Please sign in to continue.
              </div>
            )}

            {message && (
              <div
                className="mt-4 rounded-lg px-4 py-3 text-center"
                style={{
                  border: `1px solid ${BRAND.border}`,
                  backgroundColor: message.type === 'success' ? '#ffffff' : '#ffffff',
                  color: message.type === 'success' ? BRAND.crimson : BRAND.crimson,
                  fontSize: 12,
                  lineHeight: '18px',
                }}
              >
                {message.text}
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="px-7 pb-6 pt-6 sm:px-11">
            {/* Auth Method Selection - Only show if password is available */}
            {canUsePassword && (
              <div className="mt-1">
                <Label
                  className="block text-center"
                  style={{ fontSize: 10, lineHeight: '14px', letterSpacing: '0.2em', color: '#999999', fontWeight: 700, textTransform: 'uppercase' }}
                >
                  Sign in method
                </Label>

                <RadioGroup
                  value={authMethod}
                  onChange={(value) => setAuthMethod(value as AuthMethod)}
                  className="mt-3 flex justify-center gap-6"
                >
                  <Radio
                    value="magic_link"
                    className={clsx(
                      'flex items-center gap-2 cursor-pointer select-none',
                      'disabled:opacity-50 disabled:cursor-not-allowed'
                    )}
                    disabled={isLoading}
                  >
                    <div
                      className={clsx('h-4 w-4 rounded-full border-2')}
                      style={{
                        borderColor: authMethod === 'magic_link' ? BRAND.crimson : '#D1D5DB',
                        backgroundColor: authMethod === 'magic_link' ? BRAND.crimson : 'transparent',
                        boxShadow: authMethod === 'magic_link' ? `0 0 0 4px rgba(119,15,37,0.12)` : 'none',
                      }}
                    />
                    <span style={{ fontSize: 12, lineHeight: '18px', color: BRAND.crimson, fontWeight: authMethod === 'magic_link' ? 700 : 400 }}>
                      Magic Link
                    </span>
                  </Radio>

                  <Radio
                    value="password"
                    className={clsx(
                      'flex items-center gap-2 cursor-pointer select-none',
                      'disabled:opacity-50 disabled:cursor-not-allowed'
                    )}
                    disabled={isLoading}
                  >
                    <div
                      className={clsx('h-4 w-4 rounded-full border-2')}
                      style={{
                        borderColor: authMethod === 'password' ? BRAND.crimson : '#D1D5DB',
                        backgroundColor: authMethod === 'password' ? BRAND.crimson : 'transparent',
                        boxShadow: authMethod === 'password' ? `0 0 0 4px rgba(119,15,37,0.12)` : 'none',
                      }}
                    />
                    <span style={{ fontSize: 12, lineHeight: '18px', color: BRAND.crimson, fontWeight: authMethod === 'password' ? 700 : 400 }}>
                      Password
                    </span>
                  </Radio>
                </RadioGroup>
              </div>
            )}

            <Field className="mt-6 space-y-2">
              <Label style={{ fontSize: 10, lineHeight: '14px', color: '#999999', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                Email
              </Label>

              <Input
                required
                autoFocus
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                className={clsx(
                  'block w-full rounded-lg bg-white px-3 py-2 outline-none',
                  'disabled:opacity-50 disabled:cursor-not-allowed'
                )}
                style={{
                  border: `1px solid ${BRAND.border}`,
                  fontFamily: 'Tahoma, Arial, sans-serif',
                  fontSize: 12,
                  lineHeight: '18px',
                  color: BRAND.crimson,
                }}
              />
            </Field>

            {/* Password Field - Only show for password auth method */}
            {authMethod === 'password' && (
              <Field className="mt-4 space-y-2">
                <Label style={{ fontSize: 10, lineHeight: '14px', color: '#999999', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                  Password
                </Label>

                <Input
                  required
                  type="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className={clsx(
                    'block w-full rounded-lg bg-white px-3 py-2 outline-none',
                    'disabled:opacity-50 disabled:cursor-not-allowed'
                  )}
                  style={{
                    border: `1px solid ${BRAND.border}`,
                    fontFamily: 'Tahoma, Arial, sans-serif',
                    fontSize: 12,
                    lineHeight: '18px',
                    color: BRAND.crimson,
                  }}
                />
              </Field>
            )}

            <div className="mt-8">
              {/* Make the primary action resemble email CTA */}
              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
                style={{
                  borderRadius: 999,
                  backgroundColor: BRAND.crimson,
                  color: '#ffffff',
                  fontFamily: 'Tahoma, Arial, sans-serif',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  paddingTop: 12,
                  paddingBottom: 12,
                }}
              >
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

          {/* Footer strip like email */}
          <div
            className="px-6 py-4 text-center"
            style={{
              backgroundColor: BRAND.footerBg,
              borderTop: `1px solid ${BRAND.border}`,
            }}
          >
            <div style={{ fontSize: 11, lineHeight: '16px', color: '#999999' }}>
              {showContactEmail ? (
                <>
                  Request access from:{' '}
                  <Link
                    href="mailto:support@amara-arabia.ae"
                    className="font-semibold"
                    style={{ color: BRAND.crimson }}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    support@amara-arabia.ae
                  </Link>
                </>
              ) : (
                <>
                  Not a member?{' '}
                  <Link
                    href="#"
                    className="font-semibold"
                    style={{ color: BRAND.crimson }}
                    onClick={(e) => {
                      e.preventDefault()
                      setShowContactEmail(true)
                    }}
                  >
                    Contact us to get started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default function Login() {
  return (
    <Suspense
      fallback={
        <main
          className="min-h-dvh overflow-hidden"
          style={{ backgroundColor: '#F9F9F9', fontFamily: 'Tahoma, Arial, sans-serif' }}
        >
          <GradientPearl />
          <div className="isolate flex min-h-dvh items-center justify-center p-6 lg:p-8">
            <div
              className="w-full max-w-md overflow-hidden rounded-xl bg-white shadow-sm"
              style={{ border: '1px solid #EAEAEA' }}
            >
              <div className="px-7 pt-7 sm:px-11 sm:pt-10">
                <div className="flex justify-center">
                  <Link href="/" title="Home">
                    <img
                      src="/amara_flower_icon.png"
                      alt="Amara"
                      className="h-20 w-auto"
                    />
                  </Link>
                </div>
                <div className="mt-6 rounded-xl px-5 py-6 text-center" style={{ backgroundColor: '#C6A664' }}>
                  <div style={{ fontSize: 16, lineHeight: '22px', color: '#fff', fontWeight: 700 }}>
                    Loading…
                  </div>
                  <div style={{ fontSize: 12, lineHeight: '18px', color: '#fff', marginTop: 6 }}>
                    Please wait.
                  </div>
                </div>
              </div>

              <div className="px-7 pb-6 pt-6 sm:px-11">
                <div
                  className="h-10 w-full rounded-lg"
                  style={{ border: '1px solid #EAEAEA', backgroundColor: '#fff' }}
                />
                <div className="mt-4 h-10 w-full rounded-lg" style={{ backgroundColor: '#770F25', opacity: 0.2 }} />
              </div>

              <div
                className="px-6 py-4 text-center"
                style={{ backgroundColor: '#F4F4F4', borderTop: '1px solid #EAEAEA' }}
              >
                <div style={{ fontSize: 11, lineHeight: '16px', color: '#999999' }}>
                  © 2025 Johansen Holdings Limited t/a Amara · Abu Dhabi, United Arab Emirates
                </div>
              </div>
            </div>
          </div>
        </main>
      }
    >
      <LoginForm />
    </Suspense>
  )
}
