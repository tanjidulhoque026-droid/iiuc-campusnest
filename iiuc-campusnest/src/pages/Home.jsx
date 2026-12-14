import { Link } from 'react-router-dom'
import { LayoutDashboard, Lock, NotebookPen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/context/AuthContext'

const features = [
  { icon: Lock, title: 'Institutional sign-in', text: 'Only verified @ac.bd email addresses can enter the workspace.' },
  { icon: NotebookPen, title: 'Private notes', text: 'Add, edit and remove personal notes that only you can access.' },
  { icon: LayoutDashboard, title: 'Simple dashboard', text: 'See a quick overview of your notes as soon as you sign in.' },
]

export default function Home() {
  const { isVerified } = useAuth()
  return (
    <div className="space-y-12">
      <section className="py-8 text-center sm:py-14">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">CampusNest</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          A lightweight online workspace where students sign in with their institutional email and keep their personal notes in one private place.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          {isVerified ? (
            <Button asChild size="lg"><Link to="/dashboard">Go to dashboard</Link></Button>
          ) : (
            <>
              <Button asChild size="lg"><Link to="/register">Create account</Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/login">Sign in</Link></Button>
            </>
          )}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <Card key={title}>
            <CardHeader>
              <Icon className="mb-2 h-6 w-6 text-primary" />
              <CardTitle>{title}</CardTitle>
              <CardDescription>{text}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>
    </div>
  )
}
