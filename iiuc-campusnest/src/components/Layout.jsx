import { Outlet } from 'react-router-dom'
import Navbar from '@/components/Navbar'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="container flex-1 py-8"><Outlet /></main>
      <footer className="border-t py-4 text-center text-xs text-muted-foreground">
        CampusNest · CSE-2340 Software Development I · IIUC
      </footer>
    </div>
  )
}
