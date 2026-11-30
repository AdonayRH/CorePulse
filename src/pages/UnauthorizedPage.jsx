import React from 'react'
import { Link } from 'react-router-dom'
import { ShieldAlert } from 'lucide-react'
import { Logo } from '../components/Logo'

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-center items-center px-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-10 animate-pulse" />

      <div className="max-w-md w-full bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl space-y-6 text-center">
        <Link to="/" className="inline-flex decoration-none">
          <Logo size="lg" />
        </Link>
        <div className="w-14 h-14 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex items-center justify-center mx-auto">
          <ShieldAlert className="w-7 h-7 text-rose-400" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-extrabold tracking-tight">Acceso no autorizado</h2>
          <p className="text-slate-400 text-sm">No tienes permisos para ver esta sección.</p>
        </div>
        <Link
          to="/dashboard"
          className="inline-block w-full bg-gradient-to-r from-purple-500 to-emerald-500 hover:from-purple-600 hover:to-emerald-600 text-white font-bold py-3 px-4 rounded-xl transition duration-300 decoration-none"
        >
          Volver a mi panel
        </Link>
      </div>
    </div>
  )
}
