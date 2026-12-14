import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input, Textarea, Label } from '@/components/ui/input'

// Reused for both "add" and "edit". State is local; results go up through props.
export default function NoteForm({ initial = { title: '', content: '' }, submitLabel = 'Save note', onSubmit, onCancel, resetOnSubmit }) {
  const [title, setTitle] = useState(initial.title)
  const [content, setContent] = useState(initial.content)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return setError('Title is required.')
    setError('')
    setBusy(true)
    try {
      await onSubmit({ title: title.trim(), content: content.trim() })
      if (resetOnSubmit) { setTitle(''); setContent('') }
    } catch {
      setError('Could not save the note. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="note-title">Title</Label>
        <Input id="note-title" value={title} maxLength={100} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Database exam topics" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="note-content">Content</Label>
        <Textarea id="note-content" value={content} maxLength={5000} onChange={(e) => setContent(e.target.value)} placeholder="Write your note…" />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <div className="flex justify-end gap-2">
        {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
        <Button type="submit" disabled={busy}>
          {busy && <Loader2 className="h-4 w-4 animate-spin" />} {submitLabel}
        </Button>
      </div>
    </form>
  )
}
