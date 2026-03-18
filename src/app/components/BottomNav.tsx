'use client'

import { Building2, MapPin, Phone, MessageCircle } from 'lucide-react'

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-navy text-white md:hidden border-t border-white/10">
      <div className="grid grid-cols-4 h-14">
        <a href="#about" className="flex flex-col items-center justify-center gap-0.5 hover:text-gold transition-colors">
          <Building2 size={18} />
          <span className="text-[10px]">병원소개</span>
        </a>
        <a href="#map" className="flex flex-col items-center justify-center gap-0.5 hover:text-gold transition-colors">
          <MapPin size={18} />
          <span className="text-[10px]">오시는길</span>
        </a>
        <a href="tel:02-123-4567" className="flex flex-col items-center justify-center gap-0.5 hover:text-gold transition-colors">
          <Phone size={18} />
          <span className="text-[10px]">전화상담</span>
        </a>
        <a href="#" className="flex flex-col items-center justify-center gap-0.5 bg-gold/20 hover:text-gold transition-colors">
          <MessageCircle size={18} />
          <span className="text-[10px]">카카오톡</span>
        </a>
      </div>
    </nav>
  )
}
