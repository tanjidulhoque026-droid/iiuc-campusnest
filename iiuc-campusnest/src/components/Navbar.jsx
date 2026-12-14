import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { BookOpen, LogOut, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const { user, isVerified, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const links = isVerified
    ? [{ to: '/', label: 'Home', end: true }, { to: '/dashboard', label: 'Dashboard' }, { to: '/notes', label: 'My Notes' }]
    : [{ to: '/', label: 'Home', end: true }, { to: '/login', label: 'Login' }, { to: '/register', label: 'Register' }]

  const linkClass = ({ isActive }) =>
    cn(
      'rounded-md px-3 py-2 text-sm font-medium transition-colors',
      isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
    )

  async function handleLogout() {
    setOpen(false)
    await logout()
    navigate('/login', { state: { message: 'You have been signed out.' } })
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <BookOpen className="h-5 w-5 text-primary" /> CampusNest
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>{l.label}</NavLink>
          ))}
          {isVerified && (
            <div className="ml-3 flex items-center gap-3 border-l pl-3">
              <span className="max-w-[200px] truncate text-sm text-muted-foreground">{user.email}</span>
              <Button variant="outline" size="sm" onClick={handleLogout}><LogOut className="h-4 w-4" /> Sign out</Button>
            </div>
          )}
        </nav>

        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {open && (
        <nav className="container flex flex-col gap-1 pb-4 md:hidden" aria-label="Mobile">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass} onClick={() => setOpen(false)}>{l.label}</NavLink>
          ))}
          {isVerified && (
            <div className="mt-2 flex flex-col gap-2 border-t pt-3">
              <span className="truncate text-sm text-muted-foreground">{user.email}</span>
              <Button variant="outline" onClick={handleLogout}><LogOut className="h-4 w-4" /> Sign out</Button>
            </div>
          )}
        </nav>
      )}
    </header>
  )
}
