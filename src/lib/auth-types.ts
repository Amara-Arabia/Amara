/**
 * Type definitions for authentication flows
 */

/**
 * Authentication error types
 */
export type AuthErrorType = 'unauthorized' | 'auth_error' | 'insufficient_permissions'

/**
 * Query parameters for login page
 */
export interface LoginQueryParams {
  error?: AuthErrorType
  reason?: string
}

/**
 * Query parameters for auth callback
 */
export interface AuthCallbackQueryParams {
  code?: string
  error?: string
  error_description?: string
}

/**
 * Query parameters for dashboard page
 */
export interface DashboardQueryParams {
  error?: 'insufficient_permissions'
}

/**
 * Auth message type for UI display
 */
export interface AuthMessage {
  type: 'success' | 'error'
  text: string
}

/**
 * Authentication method types
 */
export type AuthMethod = 'magic_link' | 'password'

/**
 * User type classification
 */
export type UserType = 'staff' | 'client'

