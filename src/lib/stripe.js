import { supabase } from './supabase'

export async function redirectToCheckout(priceId, userId, userEmail) {
  const { data, error } = await supabase.functions.invoke('create-checkout', {
    body: { priceId, userId, userEmail },
  })

  if (error) throw new Error(error.message)
  if (!data?.url) throw new Error('No se recibió URL de checkout')

  window.location.href = data.url
}
