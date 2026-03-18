'use client'

import { Activity, Zap, Syringe, ClipboardCheck } from 'lucide-react'

const treatments = [
  {
    icon: Activity,
    title: '재활치료',
    image: '/images/treatments/treat-rehab.svg',
    description: '체계적인 재활 프로그램으로 기능 회복과 일상 복귀를 지원합니다.',
    items: ['운동치료', '작업치료', '언어치료', '인지재활치료'],
  },
  {
    icon: Zap,
    title: '물리치료',
    image: '/images/treatments/treat-physio.svg',
    description: '통증 완화와 기능 개선을 위한 전문 물리치료를 시행합니다.',
    items: ['도수치료', '체외충격파', '레이저치료', '전기치료'],
  },
  {
    icon: Syringe,
    title: '주사치료',
    image: '/images/treatments/treat-injection.svg',
    description: '비수술적 주사 치료로 빠르고 효과적인 통증 개선을 돕습니다.',
    items: ['프롤로치료', '신경차단술', 'DNA 주사', 'PRP 주사'],
  },
  {
    icon: ClipboardCheck,
    title: '건강검진',
    image: '/images/treatments/treat-checkup.svg',
    description: '맞춤형 건강검진 프로그램으로 질환을 조기에 발견합니다.',
    items: ['종합건강검진', '기업검진', '채용검진', '공무원검진'],
  },
]

export default function TreatmentSection() {
  return (
    <section id="treatments" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-14">
          <p className="text-gold font-medium tracking-widest text-sm mb-2 uppercase">
            Treatment Programs
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            주요 치료 프로그램
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="text-gray-500 max-w-xl mx-auto">
            환자 개개인에 맞춘 최적의 치료 프로그램을 운영합니다.
          </p>
        </div>

        {/* Treatment Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatments.map((treat, i) => {
            const Icon = treat.icon
            return (
              <div
                key={i}
                className="relative p-6 rounded-lg border border-gray-100 hover:border-gold/30 hover:shadow-lg transition-all duration-300 group text-center"
              >
                <div className="w-16 h-16 bg-navy rounded-full flex items-center justify-center mx-auto mb-5 group-hover:bg-gold transition-colors">
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{treat.title}</h3>
                <p className="text-gray-500 text-sm mb-5 leading-relaxed">
                  {treat.description}
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {treat.items.map((item, j) => (
                    <span
                      key={j}
                      className="text-xs bg-gray-50 text-gray-600 px-3 py-1.5 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
