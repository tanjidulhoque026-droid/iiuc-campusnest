import { useEffect, useState, useCallback } from 'react'
import {
  collection, query, where, onSnapshot, addDoc, updateDoc, deleteDoc, doc, serverTimestamp,
} from 'firebase/firestore'
import { db } from '@/lib/firebase'

// All data lives in the single "notes" collection; every query is scoped to the user's UID.
export function useNotes(uid) {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!uid) return
    const q = query(collection(db, 'notes'), where('userId', '==', uid))
    return onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => {
          const data = d.data({ serverTimestamps: 'estimate' })
          return { id: d.id, ...data, createdAt: data.createdAt?.toDate?.() ?? null }
        })
        list.sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0)) // newest first
        setNotes(list)
        setLoading(false)
      },
      () => {
        setError('Could not load your notes. Check your connection or Firestore rules.')
        setLoading(false)
      }
    )
  }, [uid])

  const addNote = useCallback(
    ({ title, content }) =>
      addDoc(collection(db, 'notes'), { title, content, userId: uid, createdAt: serverTimestamp() }),
    [uid]
  )
  const updateNote = useCallback((id, { title, content }) => updateDoc(doc(db, 'notes', id), { title, content }), [])
  const removeNote = useCallback((id) => deleteDoc(doc(db, 'notes', id)), [])

  return { notes, loading, error, addNote, updateNote, removeNote }
}
