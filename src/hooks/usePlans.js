import { useQuery } from '@tanstack/react-query'
import { fetchPlans } from '../lib/plans'

// Catálogo de planes activos desde Supabase (cambia raramente: caché de 1 hora)
export function usePlans() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['plans'],
    queryFn: fetchPlans,
    staleTime: 1000 * 60 * 60,
  })

  return { plans: data ?? [], loading: isLoading, error: isError }
}
