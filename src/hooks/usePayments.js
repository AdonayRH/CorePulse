import { useQuery } from '@tanstack/react-query'
import { fetchPaymentHistory } from '../lib/payments'
import { useAuth } from './useAuth'

export function usePayments({ enabled = true } = {}) {
  const { user } = useAuth()

  const { data, isLoading, isError } = useQuery({
    queryKey: ['payments', user?.id],
    queryFn: fetchPaymentHistory,
    enabled: !!user && enabled,
  })

  return { payments: data ?? [], loading: isLoading, error: isError }
}
