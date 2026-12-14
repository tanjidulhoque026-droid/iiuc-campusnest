import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function ProtectedRoute() {
  const { user, loading, isVerified } = useAuth()
  const location = useLocation()

  // Wait for Firebase to restore the session so a refresh doesn't bounce a valid user.
  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-muted-foreground">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading…
      </div>
    )
  }
  if (!isVerified) {
    const message = user ? 'Please verify your institutional email to continue.' : 'Please sign in to continue.'
    return <Navigate to="/login" replace state={{ from: location, message }} />
  }
  return <Outlet />
}
