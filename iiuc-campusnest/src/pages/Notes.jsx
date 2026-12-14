import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import PageHeading from '@/components/PageHeading'
import NoteForm from '@/components/NoteForm'
import NoteItem from '@/components/NoteItem'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useAuth } from '@/context/AuthContext'
import { useNotes } from '@/hooks/useNotes'

export default function Notes() {
  const { user } = useAuth()
  const { notes, loading, error, addNote, updateNote, removeNote } = useNotes(user.uid)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [deleteBusy, setDeleteBusy] = useState(false)
  const [feedback, setFeedback] = useState(null) // { type, text }

  const flash = (type, text) => { setFeedback({ type, text }); setTimeout(() => setFeedback(null), 4000) }

  async function handleAdd(data) {
    await addNote(data)
    flash('success', 'Note added.')
  }

  async function handleUpdate(data) {
    await updateNote(editing.id, data)
    setEditing(null)
    flash('success', 'Note updated.')
  }

  async function handleDelete() {
    setDeleteBusy(true)
    try {
      await removeNote(deleting.id)
      flash('success', 'Note deleted.')
    } catch {
      flash('destructive', 'Could not delete the note.')
    } finally {
      setDeleteBusy(false)
      setDeleting(null)
    }
  }

  return (
    <>
      <PageHeading title="My Notes" description="Add, view, edit and remove your personal notes." />

      {feedback && <Alert variant={feedback.type} className="mb-4">{feedback.text}</Alert>}
      {error && <Alert variant="destructive" className="mb-4">{error}</Alert>}

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="h-fit lg:col-span-1">
          <CardHeader><CardTitle>New note</CardTitle></CardHeader>
          <CardContent><NoteForm submitLabel="Add note" onSubmit={handleAdd} resetOnSubmit /></CardContent>
        </Card>

        <div className="space-y-4 lg:col-span-2">
          {loading ? (
            <div className="flex items-center text-muted-foreground"><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading…</div>
          ) : notes.length === 0 ? (
            <Card><CardContent className="p-6 text-sm text-muted-foreground">No notes yet. Use the form to add your first note.</CardContent></Card>
          ) : (
            notes.map((n) => <NoteItem key={n.id} note={n} onEdit={setEditing} onDelete={setDeleting} />)
          )}
        </div>
      </div>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit note</DialogTitle>
            <DialogDescription>Update the title or content of your note.</DialogDescription>
          </DialogHeader>
          {editing && <NoteForm key={editing.id} initial={editing} submitLabel="Save changes" onSubmit={handleUpdate} onCancel={() => setEditing(null)} />}
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete note?</DialogTitle>
            <DialogDescription>“{deleting?.title}” will be permanently removed. This cannot be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleting(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete} disabled={deleteBusy}>
              {deleteBusy && <Loader2 className="h-4 w-4 animate-spin" />} Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
