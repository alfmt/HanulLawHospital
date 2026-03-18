'use client'

import { useState, useEffect } from 'react'
import { X, ExternalLink } from 'lucide-react'

export default function PortfolioNotice() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500)
    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4 animate-fade-in-up">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setIsVisible(false)}
      />

      {/* Modal */}
      <div className="relative bg-white max-w-md w-full p-8 sm:p-10 shadow-2xl rounded-lg">
        {/* Close button */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-navy transition-colors"
          aria-label="닫기"
        >
          <X size={20} />
        </button>

        {/* Content */}
        <div className="text-center">
          <div className="w-12 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-xs tracking-[0.3em] text-gold uppercase mb-3">
            Portfolio
          </p>
          <h3 className="text-xl sm:text-2xl font-bold text-navy mb-4 leading-snug">
            포트폴리오 안내
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed mb-2">
            본 웹사이트는 실제 운영되는 사이트가 아닌
          </p>
          <p className="text-sm text-gray-500 leading-relaxed mb-6">
            <span className="font-bold text-navy">끌림웹</span>의
            웹사이트 제작 역량을 보여드리기 위한
            <br />
            <span className="font-medium text-navy">포트폴리오 데모 사이트</span>입니다.
          </p>

          <div className="border-t border-gray-200 pt-6 space-y-3">
            <a
              href="https://www.kkllimweb.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-navy hover:bg-navy-light text-white py-3 rounded text-sm tracking-wider transition-colors"
            >
              끌림웹 바로가기
              <ExternalLink size={14} />
            </a>
            <button
              onClick={() => setIsVisible(false)}
              className="w-full py-3 text-sm text-gray-500 hover:text-navy border border-gray-200 hover:border-navy rounded transition-colors"
            >
              사이트 둘러보기
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
