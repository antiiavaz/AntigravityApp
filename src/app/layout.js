import './globals.css'
import { Inter } from 'next/font/google'
import Sidebar from '@/components/Sidebar'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'ProGrade Aldrin - Fitness Tracker & Analysis',
  description: 'Advanced fitness tracking with AI technical analysis.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Sidebar />
        <div style={{ marginLeft: '260px', width: 'calc(100% - 260px)' }}>
          {children}
        </div>
      </body>
    </html>
  )
}
