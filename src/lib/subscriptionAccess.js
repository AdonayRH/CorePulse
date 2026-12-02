// Días de margen tras un pago fallido (Stripe reintenta el cobro varios días).
export const PAST_DUE_GRACE_DAYS = 3

const DAY_MS = 24 * 60 * 60 * 1000

// Decide si una fila de `subscriptions` da acceso y calcula los datos que la
// interfaz necesita. Es una función pura: recibe la fecha actual como argumento.
export function evaluateSubscription(subscription, now = Date.now()) {
  if (!subscription) {
    return { hasAccess: false, isPastDue: false, willCancel: false, renewalDate: null }
  }

  const periodEnd = subscription.current_period_end
    ? new Date(subscription.current_period_end).getTime()
    : null
  const inPaidPeriod = periodEnd !== null && periodEnd > now

  let hasAccess
  let isPastDue = false

  switch (subscription.status) {
    case 'active':
    case 'trialing':
      hasAccess = true
      break
    case 'canceled':
      // Cancelada pero con el periodo ya pagado todavía en curso
      hasAccess = inPaidPeriod
      break
    case 'past_due':
      // Margen de cortesía mientras Stripe reintenta el cobro
      hasAccess = periodEnd !== null && now < periodEnd + PAST_DUE_GRACE_DAYS * DAY_MS
      isPastDue = hasAccess
      break
    default:
      hasAccess = false
  }

  return {
    hasAccess,
    isPastDue,
    willCancel: hasAccess && (subscription.cancel_at_period_end === true || subscription.status === 'canceled'),
    renewalDate: periodEnd !== null ? new Date(periodEnd) : null,
  }
}
