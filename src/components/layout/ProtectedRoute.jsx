import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export function ProtectedRoute({ children, allowedRoles }) {
    const { user, profile, profileError, loading, refreshProfile, signOut } = useAuth()

    if (loading) return <div>Cargando...</div>

    if (!user) return <Navigate to="/login" replace />

    // Sesión válida pero no se pudo cargar el perfil: no es un problema de permisos.
    if (!profile) {
        return (
            <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center gap-4 px-4 text-center">
                <p className="text-slate-300">No se pudo cargar tu perfil.</p>
                {profileError && <p className="text-xs text-slate-500">{profileError}</p>}
                <div className="flex gap-3">
                    <button onClick={refreshProfile} className="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-600 font-semibold cursor-pointer">
                        Reintentar
                    </button>
                    <button onClick={signOut} className="px-4 py-2 rounded-xl border border-slate-700 hover:bg-slate-800 font-semibold cursor-pointer">
                        Cerrar sesión
                    </button>
                </div>
            </div>
        )
    }

    if (allowedRoles && !allowedRoles.includes(profile.role)) {
        return <Navigate to="/unauthorized" replace />
    }

    return children
}
