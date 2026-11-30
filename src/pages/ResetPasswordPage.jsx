import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { translateAuthError } from '../lib/authErrors'
import { Logo } from '../components/Logo'

export default function ResetPasswordPage() {
  const { user, loading, updatePassword } = useAuth()
  const navigate = useNavigate()

  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')

    if (password.length < 6) return setErrorMsg('La contraseña debe tener al menos 6 caracteres.')
    if (password !== confirm) return setErrorMsg('Las contraseñas no coinciden.')

    setSubmitting(true)
    try {
      const { error } = await updatePassword(password)
      if (error) {
        setErrorMsg(translateAuthError(error, 'No se pudo cambiar la contraseña. Inténtalo de nuevo.'))
      } else {
        setDone(true)
        setTimeout(() => navigate('/dashboard'), 1500)
      }
    } catch {
      setErrorMsg('Error inesperado. Inténtalo de nuevo.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass = 'w-full bg-slate-950 border border-slate-850 focus:border-purple-500 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-purple-500 transition duration-200 text-base'

  let content
  if (loading) {
    content = <p className="text-center text-slate-400 text-sm">Verificando enlace...</p>
  } else if (!user) {
    // Sin sesión de recuperación: el enlace es inválido o ha caducado.
    content = (
      <div className="space-y-4 text-center">
        <p className="text-sm text-slate-300">Este enlace no es válido o ha caducado.</p>
        <Link to="/forgot-password" className="inline-block text-purple-400 hover:text-purple-300 font-semibold decoration-none">
          Solicitar un enlace nuevo
        </Link>
      </div>
    )
  } else if (done) {
    content = <p className="text-center text-emerald-400 text-sm font-semibold">Contraseña actualizada. Redirigiendo...</p>
  } else {
    content = (
      <>
        {errorMsg && (
          <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm p-4 rounded-xl text-center">
            {errorMsg}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-300 block">Nueva contraseña</label>
            <input
              type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 6 caracteres" className={inputClass}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-300 block">Confirmar contraseña</label>
            <input
              type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)}
              placeholder="Repite la contraseña" className={inputClass}
            />
          </div>
          <button
            type="submit" disabled={submitting}
            className="w-full bg-gradient-to-r from-purple-500 to-emerald-500 hover:from-purple-600 hover:to-emerald-600 text-white font-bold py-3 px-4 rounded-xl transition duration-300 shadow-lg shadow-purple-500/10 active:scale-[0.98] disabled:opacity-50 cursor-pointer text-base"
          >
            {submitting ? 'Guardando...' : 'Cambiar contraseña'}
          </button>
        </form>
      </>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-center items-center px-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-10 animate-pulse" />

      <div className="max-w-md w-full bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl space-y-8 relative">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex decoration-none">
            <Logo size="lg" />
          </Link>
          <h2 className="text-3xl font-extrabold tracking-tight mt-6 mb-2">Nueva contraseña</h2>
          <p className="text-slate-400 text-sm">Elige una contraseña segura para tu cuenta.</p>
        </div>
        {content}
      </div>
    </div>
  )
}
