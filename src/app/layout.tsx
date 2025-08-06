import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '변호사 지식마케팅 | 유튜브 쇼츠 자동 생성 서비스',
  description: '변호사를 위한 전문적인 지식마케팅 유튜브 쇼츠 자동 생성 서비스입니다. AI 기반으로 법률 콘텐츠를 효과적으로 제작하고 마케팅하세요.',
  keywords: ['변호사', '지식마케팅', '유튜브 쇼츠', 'AI', '법률 마케팅', '자동화'],
  authors: [{ name: 'Lawyer Marketing Solutions' }],
  openGraph: {
    title: '변호사 지식마케팅 | 유튜브 쇼츠 자동 생성',
    description: '변호사를 위한 전문적인 지식마케팅 유튜브 쇼츠 자동 생성 서비스',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  )
}