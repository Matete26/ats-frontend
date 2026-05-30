import './globals.css'
import { Providers } from '@/components/layout/Providers'

export const metadata = {
  title: {
    default: 'TalentFlow ATS - Modern Recruitment Platform',
    template: '%s | TalentFlow ATS',
  },
  description: 'Enterprise-grade Applicant Tracking System for modern recruitment teams',
  keywords: ['ATS', 'recruitment', 'hiring', 'talent acquisition', 'applicant tracking'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
