// components/ui/AppToaster.tsx
'use client'

import { useTheme } from 'next-themes'
import { Toaster } from 'sonner'

export default function AppToaster() {
    const { resolvedTheme } = useTheme()

    return (
        <Toaster
            theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
            position="top-right"
            richColors
            closeButton
        />
    )
}
