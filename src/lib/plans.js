import { supabase } from './supabase'

// Meses que cubre cada intervalo del enum plan_interval
const INTERVAL_MONTHS = { monthly: 1, quarterly: 3, semiannual: 6, annual: 12 }

// Valor del parámetro ?plan= de la URL de registro → intervalo del plan
export const PLAN_SLUG_TO_INTERVAL = {
  monthly: 'monthly',
  '3months': 'quarterly',
  '6months': 'semiannual',
}

const PERIOD_LABEL = {
  monthly: '/ mes',
  quarterly: '/ 3 meses',
  semiannual: '/ 6 meses',
  annual: '/ año',
}

function formatMoney(amount, currency = 'eur') {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: currency.toUpperCase(),
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount)
}

// Lee los planes activos de la tabla `plans` (lectura pública) y calcula los
// textos que antes estaban duplicados en el código (precio, equivalente, ahorro).
export async function fetchPlans() {
  const { data, error } = await supabase
    .from('plans')
    .select('id, name, description, interval, price, currency, stripe_price_id')
    .eq('is_active', true)
    .order('price', { ascending: true })

  if (error) throw error

  const monthly = data.find(p => p.interval === 'monthly')

  return data.map(plan => {
    const months = INTERVAL_MONTHS[plan.interval] ?? 1
    const price = Number(plan.price)
    const perMonth = price / months
    const savingsPct = monthly && months > 1
      ? Math.round((1 - perMonth / Number(monthly.price)) * 100)
      : 0

    return {
      id: plan.id,
      name: plan.name,
      interval: plan.interval,
      months,
      price: formatMoney(price, plan.currency),
      period: PERIOD_LABEL[plan.interval] ?? '',
      equivalent: months > 1 ? `${formatMoney(perMonth, plan.currency)}/mes` : null,
      savings: savingsPct > 0 ? `Ahorra ${savingsPct}%` : null,
      highlight: plan.interval === 'quarterly',
      priceId: plan.stripe_price_id,
    }
  })
}
