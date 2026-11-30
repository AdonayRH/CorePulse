import { useState, useEffect, useRef } from 'react'
import { supabase } from '../lib/supabase'
import { AuthContext } from './authContext'

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [profile, setProfile] = useState(null)
    const [profileError, setProfileError] = useState(null)
    const [loading, setLoading] = useState(true)

    // Id del usuario cuyo perfil está cargado/cargándose. Evita recargar el
    // perfil en cada TOKEN_REFRESHED y descarta respuestas de otro usuario.
    const currentUserId = useRef(null)

    async function loadProfile(userId) {
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single()

        if (currentUserId.current !== userId) return // la sesión cambió mientras tanto

        setProfile(error ? null : data)
        setProfileError(error ? error.message : null)
        setLoading(false)
    }

    useEffect(() => {
        // INITIAL_SESSION se emite al suscribirse, así que cubre la sesión inicial.
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                const nextUser = session?.user ?? null
                setUser(nextUser)

                if (!nextUser) {
                    currentUserId.current = null
                    setProfile(null)
                    setProfileError(null)
                    setLoading(false)
                } else if (nextUser.id !== currentUserId.current) {
                    currentUserId.current = nextUser.id
                    setLoading(true)
                    loadProfile(nextUser.id)
                }
            }
        )

        return () => subscription.unsubscribe()
    }, [])

    async function refreshProfile() {
        if (!currentUserId.current) return
        setLoading(true)
        await loadProfile(currentUserId.current)
    }

    async function signIn(email, password) {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        return { error }
    }

    async function signUp(email, password, fullName) {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { full_name: fullName } }
        })
        return { error, needsEmailConfirmation: !error && !data?.session }
    }

    async function resetPassword(email) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`,
        })
        return { error }
    }

    async function updatePassword(newPassword) {
        const { error } = await supabase.auth.updateUser({ password: newPassword })
        return { error }
    }

    async function signOut() {
        await supabase.auth.signOut()
    }

    const value = {
        user,
        profile,
        profileError,
        loading,
        isAdmin: profile?.role === 'admin',
        isTrainer: profile?.role === 'trainer',
        isUser: profile?.role === 'user',
        signIn,
        signUp,
        resetPassword,
        updatePassword,
        signOut,
        refreshProfile,
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
