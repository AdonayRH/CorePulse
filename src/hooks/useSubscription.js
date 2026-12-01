import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import { useAuth } from './useAuth'

const EXEMPT_ROLES = ['admin', 'trainer']
const ACTIVE_STATUSES = ['active', 'trialing']

async function fetchSubscription(userId) {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*, plan:plans(name, interval)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  if (error) throw error
  return data
}

export function useSubscription() {
  const { user, profile } = useAuth()
  const isExempt = EXEMPT_ROLES.includes(profile?.role)

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['subscription', user?.id],
    queryFn: () => fetchSubscription(user.id),
    enabled: !!user && !!profile && !isExempt,
  })

  const subscription = isExempt ? { status: 'active' } : (data ?? null)
  const loading = !!user && !isExempt && (!profile || isLoading)
  const hasAccess = isExempt || ACTIVE_STATUSES.includes(subscription?.status)

  return { subscription, loading, hasAccess, refetch }
}
