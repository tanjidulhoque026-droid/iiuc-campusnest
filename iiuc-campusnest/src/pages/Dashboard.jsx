import { Link } from 'react-router-dom'
import { CalendarClock, FileText, Loader2, StickyNote } from 'lucide-react'
import PageHeading from '@/components/PageHeading'
import SummaryCard from '@/components/SummaryCard'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useAuth } from '@/context/AuthContext'
import { useNotes } from '@/hooks/useNotes'
import { formatDate } from '@/lib/utils'

export default function Dashboard() {
  const { user } = useAuth()
  const { notes, loading, error } = useNotes(user.uid)
  const latest = notes[0]

  return (
    <>
      <PageHeading title="Dashboard" description={`Welcome back, ${user.email}`}>
        <Button asChild><Link to="/notes">Manage notes</Link></Button>
      </PageHeading>

      {error && <Alert variant="destructive" className="mb-4">{error}</Alert>}

      {loading ? (
        <div className="flex items-center py-10 text-muted-foreground"><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading your notes…</div>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <SummaryCard title="Total notes" value={notes.length} hint="Stored privately under your account" icon={StickyNote} />
            <SummaryCard title="Latest note" value={latest ? latest.title : '—'} hint={latest ? 'Most recently created' : 'No notes yet'} icon={FileText} />
            <SummaryCard title="Last activity" value={latest ? formatDate(latest.createdAt) : '—'} hint="Creation time of your newest note" icon={CalendarClock} />
          </div>

          <Card>
            <CardHeader><CardTitle>Recent notes</CardTitle></CardHeader>
            <CardContent>
              {notes.length === 0 ? (
                <p className="text-sm text-muted-foreground">You have no notes yet. <Link to="/notes" className="text-primary hover:underline">Create your first note</Link>.</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow><TableHead>Title</TableHead><TableHead className="hidden sm:table-cell">Preview</TableHead><TableHead>Created</TableHead></TableRow>
                  </TableHeader>
                  <TableBody>
                    {notes.slice(0, 5).map((n) => (
                      <TableRow key={n.id}>
                        <TableCell className="font-medium">{n.title}</TableCell>
                        <TableCell className="hidden max-w-xs truncate text-muted-foreground sm:table-cell">{n.content}</TableCell>
                        <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(n.createdAt)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
