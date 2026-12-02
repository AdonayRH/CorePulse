import { supabase } from './supabase'

// Historial de pagos del usuario (la política RLS solo devuelve los suyos)
export async function fetchPaymentHistory() {
  const { data, error } = await supabase
    .from('payment_history')
    .select('id, amount, currency, status, invoice_url, created_at')
    .order('created_at', { ascending: false })
    .limit(24)

  if (error) throw error
  return data ?? []
}
