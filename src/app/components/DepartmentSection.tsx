'use client'

import { Heart, Bone, Brain, ScanLine } from 'lucide-react'

const departments = [
  {
    icon: Heart,
    title: '내과',
    image: '/images/departments/dept-internal.webp',
    description: '만성질환 관리, 건강검진, 내분비 질환 등 내과 전 분야의 체계적인 진료를 제공합니다.',
    details: ['고혈압·당뇨 관리', '위·대장 내시경', '간·신장 질환', '갑상선 질환'],
  },
  {
    icon: Bone,
    title: '정형외과',
    image: '/images/departments/dept-orthopedic.webp',
    description: '척추·관절 질환의 정확한 진단과 비수술적 치료를 통해 일상 복귀를 돕습니다.',
    details: ['척추 디스크 치료', '관절염·오십견', '스포츠 손상', '골절·외상 치료'],
  },
  {
    icon: Brain,
    title: '정신건강의학과',
    image: '/images/departments/dept-mental.webp',
    description: '스트레스, 불안, 우울 등 정신건강 문제에 대한 전문적인 상담과 치료를 제공합니다.',
    details: ['우울증·불안장애', '수면장애', '스트레스 관리', 'PTSD 치료'],
  },
  {
    icon: ScanLine,
    title: '영상의학과',
    image: '/images/departments/dept-radiology.webp',
    description: '최첨단 영상장비를 활용한 정밀 진단으로 정확한 치료 방향을 제시합니다.',
    details: ['MRI·CT 촬영', '초음파 검사', '디지털 X-ray', '골밀도 검사'],
  },
]

export default function DepartmentSection() {
  return (
    <section id="departments" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-14">
          <p className="text-gold font-medium tracking-widest text-sm mb-2 uppercase">
            Departments
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            주요 진료과목
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="text-gray-500 max-w-xl mx-auto">
            전문의 협진 시스템을 통해 환자에게 최적의 치료를 제공합니다.
          </p>
        </div>

        {/* Department Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((dept, i) => {
            const Icon = dept.icon
            return (
              <div
                key={i}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-navy/5 to-gold/10 relative overflow-hidden">
                  <img
                    src={dept.image}
                    alt={dept.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon size={48} className="text-navy/15" />
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center">
                      <Icon size={20} className="text-gold" />
                    </div>
                    <h3 className="text-xl font-bold text-navy">{dept.title}</h3>
                  </div>
                  <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                    {dept.description}
                  </p>
                  <ul className="space-y-1.5">
                    {dept.details.map((detail, j) => (
                      <li key={j} className="text-sm text-gray-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
