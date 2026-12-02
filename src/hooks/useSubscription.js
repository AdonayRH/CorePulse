import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import { evaluateSubscription } from '../lib/subscriptionAccess'
import { useAuth } from './useAuth'

const EXEMPT_ROLES = ['admin', 'trainer']
const EXEMPT_STATE = { hasAccess: true, isPastDue: false, willCancel: false, renewalDate: null }

// Tras volver de Stripe, el webhook tarda unos segundos en escribir la suscripción:
// se consulta cada 3 s (máx. 40 veces ≈ 2 min) hasta que aparezca el acceso.
const POLL_INTERVAL_MS = 3000
const POLL_MAX_UPDATES = 40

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

export function useSubscription({ poll = false } = {}) {
  const { user, profile } = useAuth()
  const isExempt = EXEMPT_ROLES.includes(profile?.role)

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['subscription', user?.id],
    queryFn: () => fetchSubscription(user.id),
    enabled: !!user && !!profile && !isExempt,
    refetchInterval: (query) => {
      if (!poll) return false
      if (evaluateSubscription(query.state.data).hasAccess) return false
      return query.state.dataUpdateCount < POLL_MAX_UPDATES ? POLL_INTERVAL_MS : false
    },
  })

  const subscription = isExempt ? { status: 'active' } : (data ?? null)
  const access = isExempt ? EXEMPT_STATE : evaluateSubscription(data)
  const loading = !!user && !isExempt && (!profile || isLoading)

  return {
    subscription,
    loading,
    refetch,
    hasAccess: access.hasAccess,
    isPastDue: access.isPastDue,
    willCancel: access.willCancel,
    renewalDate: access.renewalDate,
    confirmingPayment: poll && !access.hasAccess,
  }
}
