import { createContext, useContext, useEffect, useReducer, useState } from 'react'
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  signOut,
} from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { isInstitutionalEmail } from '@/lib/utils'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

const MESSAGES = {
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/user-not-found': 'Incorrect email or password.',
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/weak-password': 'Password must be at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'auth/network-request-failed': 'Network error. Check your connection.',
}
export const friendlyError = (err) => err?.appMessage || MESSAGES[err?.code] || 'Something went wrong. Please try again.'

const appError = (code, appMessage) => Object.assign(new Error(appMessage), { code, appMessage })
const DOMAIN_MSG = 'Only institutional email addresses ending in @ac.bd are allowed.'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [, rerender] = useReducer((n) => n + 1, 0)

  // Firebase restores the session from its own storage, so refresh doesn't sign users out.
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (u && !u.emailVerified) {
        try { await u.reload() } catch { /* ignore */ }
      }
      setUser(u)
      setLoading(false)
    })
    return unsub
  }, [])

  const isVerified = !!user && user.emailVerified && isInstitutionalEmail(user.email)

  async function register(email, password) {
    if (!isInstitutionalEmail(email)) throw appError('app/domain', DOMAIN_MSG)
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password)
    await sendEmailVerification(cred.user)
    await signOut(auth) // must verify before entering the workspace
  }

  async function login(email, password) {
    if (!isInstitutionalEmail(email)) throw appError('app/domain', DOMAIN_MSG)
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password)
    await cred.user.reload()
    if (!auth.currentUser.emailVerified) {
      await signOut(auth)
      throw appError('app/unverified', 'Your email is not verified yet. Check your inbox (and spam) for the verification link.')
    }
    rerender()
  }

  async function resendVerification(email, password) {
    if (!isInstitutionalEmail(email)) throw appError('app/domain', DOMAIN_MSG)
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password)
    await cred.user.reload()
    if (!auth.currentUser.emailVerified) await sendEmailVerification(cred.user)
    const already = auth.currentUser.emailVerified
    await signOut(auth)
    return already
  }

  const logout = () => signOut(auth)

  return (
    <AuthContext.Provider value={{ user, loading, isVerified, register, login, logout, resendVerification }}>
      {children}
    </AuthContext.Provider>
  )
}
