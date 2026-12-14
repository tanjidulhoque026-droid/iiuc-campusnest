import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <p className="text-5xl font-bold text-primary">404</p>
      <h1 className="mt-3 text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-muted-foreground">The page you are looking for doesn’t exist.</p>
      <Button asChild className="mt-6"><Link to="/">Back to home</Link></Button>
    </div>
  )
}
