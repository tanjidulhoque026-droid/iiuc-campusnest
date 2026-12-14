import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const alertVariants = cva('relative w-full rounded-lg border p-4 text-sm', {
  variants: {
    variant: {
      default: 'bg-card text-foreground',
      destructive: 'border-destructive/40 bg-destructive/5 text-destructive',
      success: 'border-emerald-300 bg-emerald-50 text-emerald-800',
    },
  },
  defaultVariants: { variant: 'default' },
})

const Alert = React.forwardRef(({ className, variant, ...props }, ref) => (
  <div ref={ref} role="alert" className={cn(alertVariants({ variant }), className)} {...props} />
))
Alert.displayName = 'Alert'
const AlertTitle = ({ className, ...props }) => <h5 className={cn('mb-1 font-medium leading-none', className)} {...props} />
const AlertDescription = ({ className, ...props }) => <div className={cn('text-sm', className)} {...props} />
export { Alert, AlertTitle, AlertDescription }
