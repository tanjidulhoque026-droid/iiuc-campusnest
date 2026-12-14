import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input, Label } from '@/components/ui/input'
import { useAuth, friendlyError } from '@/context/AuthContext'

export default function Login() {
  const { login, resendVerification, isVerified, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState(location.state?.message || '')
  const [needsVerify, setNeedsVerify] = useState(false)

  if (!loading && isVerified) return <Navigate to={location.state?.from?.pathname || '/dashboard'} replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setError(''); setInfo(''); setNeedsVerify(false); setBusy(true)
    try {
      await login(email, password)
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
    } catch (err) {
      setError(friendlyError(err))
      setNeedsVerify(err.code === 'app/unverified')
    } finally {
      setBusy(false)
    }
  }

  async function handleResend() {
    setBusy(true); setError('')
    try {
      const already = await resendVerification(email, password)
      setNeedsVerify(false)
      setInfo(already ? 'Your email is already verified. Try signing in.' : 'Verification email sent. Check your inbox.')
    } catch (err) {
      setError(friendlyError(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Sign in</CardTitle>
          <CardDescription>Use your institutional email (ending in @ac.bd).</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {info && <Alert variant="success">{info}</Alert>}
            {error && <Alert variant="destructive">{error}</Alert>}
            {needsVerify && (
              <Button type="button" variant="outline" className="w-full" onClick={handleResend} disabled={busy || !password}>
                Resend verification email
              </Button>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="student@iiuc.ac.bd" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button type="submit" className="w-full" disabled={busy}>
              {busy && <Loader2 className="h-4 w-4 animate-spin" />} Sign in
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              New here? <Link to="/register" className="text-primary hover:underline">Create an account</Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
