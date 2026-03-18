'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'

const notices = [
  { date: '2024.03.15', title: '3월 건강검진 할인 이벤트 안내', tag: '이벤트' },
  { date: '2024.03.10', title: '설 연휴 진료 안내', tag: '공지' },
  { date: '2024.03.05', title: '신규 MRI 장비 도입 안내', tag: '소식' },
  { date: '2024.02.28', title: '주차장 이용 안내 변경', tag: '공지' },
  { date: '2024.02.20', title: '직장인 건강관리 프로그램 오픈', tag: '이벤트' },
]

export default function ContactSection() {
  const [activeTab, setActiveTab] = useState<'form' | 'notice'>('form')

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-14">
          <p className="text-gold font-medium tracking-widest text-sm mb-2 uppercase">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            상담문의
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div>
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setActiveTab('form')}
                className={`px-5 py-2.5 rounded font-medium text-sm transition-colors ${
                  activeTab === 'form'
                    ? 'bg-navy text-white'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                상담 신청
              </button>
              <button
                onClick={() => setActiveTab('notice')}
                className={`px-5 py-2.5 rounded font-medium text-sm transition-colors ${
                  activeTab === 'notice'
                    ? 'bg-navy text-white'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                공지사항
              </button>
            </div>

            {activeTab === 'form' ? (
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <select className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm bg-white text-gray-700">
                  <option value="">진료과목을 선택해주세요</option>
                  <option value="internal">내과</option>
                  <option value="orthopedic">정형외과</option>
                  <option value="mental">정신건강의학과</option>
                  <option value="radiology">영상의학과</option>
                  <option value="rehab">재활치료</option>
                  <option value="checkup">건강검진</option>
                </select>

                <input
                  type="text"
                  placeholder="이름"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm"
                />

                <input
                  type="tel"
                  placeholder="연락처 (예: 010-1234-5678)"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm"
                />

                <textarea
                  placeholder="상담 내용을 입력해주세요"
                  rows={4}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm resize-none"
                />

                <label className="flex items-start gap-2 cursor-pointer">
                  <input type="checkbox" className="mt-1 accent-gold" />
                  <span className="text-xs text-gray-500">
                    개인정보 수집 및 이용에 동의합니다. (상담 목적으로만 사용되며, 상담 완료 후 즉시 파기됩니다.)
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold-dark text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <Send size={16} />
                  상담 신청하기
                </button>
              </form>
            ) : (
              <div className="space-y-3">
                {notices.map((notice, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <span className={`text-xs px-2 py-0.5 rounded font-medium flex-shrink-0 ${
                      notice.tag === '이벤트'
                        ? 'bg-gold/10 text-gold'
                        : notice.tag === '소식'
                        ? 'bg-blue-50 text-blue-500'
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      {notice.tag}
                    </span>
                    <span className="text-sm text-gray-700 truncate flex-1">{notice.title}</span>
                    <span className="text-xs text-gray-400 flex-shrink-0">{notice.date}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right side - CTA */}
          <div className="bg-navy rounded-lg p-8 text-white flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-4">
              빠른 상담이 필요하신가요?
            </h3>
            <p className="text-white/70 mb-8 leading-relaxed">
              전화 한 통이면 전문 상담사가 친절하게 안내해 드립니다.
              진료 예약부터 검진 상담까지, 무엇이든 물어보세요.
            </p>

            <div className="space-y-4">
              <a
                href="tel:02-123-4567"
                className="block w-full bg-gold hover:bg-gold-dark text-white text-center py-4 rounded-lg font-bold text-lg transition-colors"
              >
                📞 02-123-4567
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="#"
                  className="bg-[#03C75A] hover:opacity-90 text-white text-center py-3 rounded-lg font-medium text-sm transition-opacity"
                >
                  네이버 예약
                </a>
                <a
                  href="#"
                  className="bg-[#FEE500] hover:opacity-90 text-[#191919] text-center py-3 rounded-lg font-bold text-sm transition-opacity"
                >
                  카카오톡 상담
                </a>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-white/50 text-xs">
                상담 가능 시간: 평일 09:00 ~ 18:00 / 토요일 09:00 ~ 13:00
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
