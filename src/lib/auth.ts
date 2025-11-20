import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function getUser() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user
}

export async function getSession() {
  const supabase = await createClient()
  const {
    data: { session },
  } = await supabase.auth.getSession()
  return session
}

export async function requireAuth() {
  const user = await getUser()
  if (!user) {
    redirect('/login?error=unauthorized')
  }
  return user
}

export async function requireAdmin() {
  const user = await requireAuth()
  // Check if user has admin role from user_metadata or a separate user_roles table
  // For now, checking user_metadata.role - update based on your Supabase setup
  const supabase = await createClient()
  
  // Try to get role from user_metadata first
  const userRole = user.user_metadata?.role
  
  if (userRole === 'admin') {
    return user
  }

  // Fallback: check profiles table if it exists
  try {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (profile?.role !== 'admin') {
      redirect('/dashboard?error=insufficient_permissions')
    }
  } catch (error) {
    // If profiles table doesn't exist, check user_metadata only
    if (userRole !== 'admin') {
      redirect('/dashboard?error=insufficient_permissions')
    }
  }
  
  return user
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}

