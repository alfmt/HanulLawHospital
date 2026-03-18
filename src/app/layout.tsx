import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '한울법무병원 | 정확한 진단, 신뢰할 수 있는 치료',
  description: '한울법무병원은 전문의 협진 시스템과 최첨단 의료장비를 갖춘 종합병원입니다. 내과, 정형외과, 정신건강의학과, 영상의학과 진료.',
  icons: {
    icon: '/favicon.webp',
    apple: '/favicon.webp',
  },
  openGraph: {
    title: '한울법무병원 | 정확한 진단, 신뢰할 수 있는 치료',
    description: '전문의 협진 시스템과 최첨단 의료장비를 갖춘 종합병원',
    images: ['/images/og-image.webp'],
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
      <body>{children}</body>
    </html>
  )
}
