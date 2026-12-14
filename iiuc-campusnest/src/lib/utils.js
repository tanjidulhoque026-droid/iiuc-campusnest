import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Accepts name@ac.bd and name@sub.ac.bd (e.g. student@iiuc.ac.bd)
const INSTITUTIONAL = /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/i
export const isInstitutionalEmail = (email = '') => INSTITUTIONAL.test(email.trim())

export function formatDate(date) {
  if (!date) return 'Just now'
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date)
}
