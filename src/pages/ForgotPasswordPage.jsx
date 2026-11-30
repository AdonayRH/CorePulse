import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, MailCheck } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { translateAuthError } from '../lib/authErrors'
import { Logo } from '../components/Logo'

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth()

  const [email, setEmail] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')
    setSubmitting(true)
    try {
      const { error } = await resetPassword(email)
      if (error) setErrorMsg(translateAuthError(error, 'No se pudo enviar el correo. Inténtalo de nuevo.'))
      else setSent(true)
    } catch {
      setErrorMsg('Error inesperado. Inténtalo de nuevo.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-center items-center px-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-10 animate-pulse" />

      <Link
        to="/login"
        className="absolute top-6 left-6 flex items-center gap-2 text-slate-400 hover:text-white transition duration-200 decoration-none group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-200" />
        <span className="text-sm font-semibold">Volver</span>
      </Link>

      <div className="max-w-md w-full bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl space-y-8 relative">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex decoration-none">
            <Logo size="lg" />
          </Link>
          <h2 className="text-3xl font-extrabold tracking-tight mt-6 mb-2">Recupera tu contraseña</h2>
          <p className="text-slate-400 text-sm">Te enviaremos un enlace para crear una nueva.</p>
        </div>

        {sent ? (
          <div className="space-y-4 text-center">
            <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-center mx-auto">
              <MailCheck className="w-7 h-7 text-emerald-400" />
            </div>
            <p className="text-sm text-slate-300">
              Si <span className="font-semibold text-white">{email}</span> tiene una cuenta, recibirás un correo con las instrucciones.
            </p>
          </div>
        ) : (
          <>
            {errorMsg && (
              <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm p-4 rounded-xl text-center">
                {errorMsg}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-300 block">Correo Electrónico</label>
                <input
                  type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="ejemplo@corepulse.com"
                  className="w-full bg-slate-950 border border-slate-850 focus:border-purple-500 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-purple-500 transition duration-200 text-base"
                />
              </div>
              <button
                type="submit" disabled={submitting}
                className="w-full bg-gradient-to-r from-purple-500 to-emerald-500 hover:from-purple-600 hover:to-emerald-600 text-white font-bold py-3 px-4 rounded-xl transition duration-300 shadow-lg shadow-purple-500/10 active:scale-[0.98] disabled:opacity-50 cursor-pointer text-base"
              >
                {submitting ? 'Enviando...' : 'Enviar enlace'}
              </button>
            </form>
          </>
        )}

        <div className="text-center text-sm text-slate-400">
          ¿La recordaste?{' '}
          <Link to="/login" className="text-purple-400 hover:text-purple-300 font-semibold decoration-none transition duration-200">
            Inicia sesión
          </Link>
        </div>
      </div>
    </div>
  )
}
