import { type ReactNode } from 'react'
import { ThemeProvider } from '@/providers/ThemeProvider'
import './globals.css'
import AppToaster from "@/components/ui/toaster/AppToaster";




export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" dir="ltr" suppressHydrationWarning>
        <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            {children}
            <AppToaster />
        </ThemeProvider>
        </body>
        </html>
    )
}
