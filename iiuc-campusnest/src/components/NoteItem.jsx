import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { formatDate } from '@/lib/utils'

export default function NoteItem({ note, onEdit, onDelete }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="break-words">{note.title}</CardTitle>
        <CardDescription>{formatDate(note.createdAt)}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap break-words text-sm text-muted-foreground">{note.content || 'No content.'}</p>
        <div className="mt-4 flex gap-2">
          <Button variant="outline" size="sm" onClick={() => onEdit(note)}><Pencil className="h-4 w-4" /> Edit</Button>
          <Button variant="outline" size="sm" className="text-destructive" onClick={() => onDelete(note)}>
            <Trash2 className="h-4 w-4" /> Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
