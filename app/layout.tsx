import { type ReactNode } from 'react'
import { ThemeProvider } from '@/providers/ThemeProvider'
import './globals.css'




export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" dir="ltr" suppressHydrationWarning>
        <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            {children}
        </ThemeProvider>
        </body>
        </html>
    )
}
