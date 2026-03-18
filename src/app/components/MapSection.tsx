'use client'

import { MapPin, Phone, Clock, Printer } from 'lucide-react'

const scheduleData = [
  { day: '월 ~ 금', time: '09:00 ~ 18:00' },
  { day: '토요일', time: '09:00 ~ 13:00' },
  { day: '일·공휴일', time: '휴진' },
  { day: '점심시간', time: '13:00 ~ 14:00' },
]

export default function MapSection() {
  return (
    <section id="map" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-14">
          <p className="text-gold font-medium tracking-widest text-sm mb-2 uppercase">
            Location
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            오시는 길
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Map */}
          <div className="aspect-square md:aspect-auto md:min-h-[400px] rounded-lg overflow-hidden bg-gray-100 relative">
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-navy/5 to-gold/10">
              {/* Decorative map grid */}
              <div className="absolute inset-0 opacity-10">
                <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div key={i} className="border border-navy/20" />
                  ))}
                </div>
              </div>
              {/* Map pin */}
              <div className="relative z-10 text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <MapPin size={32} className="text-white" />
                </div>
                <p className="text-navy font-bold text-lg mb-1">한울법무병원</p>
                <p className="text-gray-500 text-sm mb-6">서울특별시 강남구 테헤란로 123</p>
                <div className="flex gap-3 justify-center">
                  <a
                    href="https://map.kakao.com/link/map/한울법무병원,37.4979,127.0276"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gold text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gold-dark transition-colors shadow"
                  >
                    카카오맵에서 보기
                  </a>
                  <a
                    href="https://map.naver.com/p/search/서울 강남구 테헤란로 123"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#03C75A] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity shadow"
                  >
                    네이버지도
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-gold" />
              </div>
              <div>
                <h3 className="font-bold text-navy mb-1">주소</h3>
                <p className="text-gray-600 text-sm">서울특별시 강남구 테헤란로 123</p>
                <p className="text-gray-400 text-xs mt-1">강남역 3번 출구에서 도보 5분</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center flex-shrink-0">
                <Phone size={20} className="text-gold" />
              </div>
              <div>
                <h3 className="font-bold text-navy mb-1">연락처</h3>
                <p className="text-gray-600 text-sm">
                  <span className="font-medium">TEL</span> 02-123-4567
                </p>
                <p className="text-gray-600 text-sm flex items-center gap-1">
                  <span className="font-medium">FAX</span> 02-123-4568
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center flex-shrink-0">
                <Clock size={20} className="text-gold" />
              </div>
              <div>
                <h3 className="font-bold text-navy mb-3">진료시간</h3>
                <div className="space-y-2">
                  {scheduleData.map((s, i) => (
                    <div key={i} className="flex items-center gap-4 text-sm">
                      <span className="w-20 text-gray-500 font-medium">{s.day}</span>
                      <span className={`${s.time === '휴진' ? 'text-red-400' : 'text-gray-700'}`}>
                        {s.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Parking */}
            <div className="bg-gold/5 border border-gold/20 rounded-lg p-4">
              <p className="text-sm text-navy font-medium">🅿️ 주차 안내</p>
              <p className="text-xs text-gray-500 mt-1">
                건물 지하주차장 이용 가능 (진료 환자 2시간 무료)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
