'use client'

import { MessageCircle, Calendar } from 'lucide-react'

export default function TopBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 h-10 flex items-center justify-end gap-3 text-sm">
        <a
          href="#"
          className="flex items-center gap-1.5 hover:text-gold transition-colors"
        >
          <Calendar size={14} />
          <span className="hidden sm:inline">네이버 예약</span>
        </a>
        <span className="text-white/30">|</span>
        <a
          href="#"
          className="flex items-center gap-1.5 hover:text-gold transition-colors"
        >
          <MessageCircle size={14} />
          <span className="hidden sm:inline">카카오톡 상담</span>
        </a>
      </div>
    </div>
  )
}
