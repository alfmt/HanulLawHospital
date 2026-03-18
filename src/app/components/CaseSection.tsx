'use client'

const cases = [
  {
    category: '정형외과',
    title: '허리 디스크 비수술 치료',
    description: '3개월간의 체계적인 비수술 치료를 통해 수술 없이 일상에 복귀한 사례',
    period: '치료기간: 12주',
  },
  {
    category: '재활치료',
    title: '교통사고 후 재활',
    description: '교통사고 이후 전문 재활 프로그램을 통해 정상 보행까지 회복한 사례',
    period: '치료기간: 8주',
  },
  {
    category: '내과',
    title: '만성질환 통합관리',
    description: '고혈압·당뇨 복합질환 환자의 체계적 관리를 통한 수치 정상화 사례',
    period: '관리기간: 6개월',
  },
  {
    category: '정신건강의학과',
    title: '직장인 번아웃 증후군',
    description: '전문 상담과 치료를 통해 업무 복귀에 성공한 직장인 스트레스 관리 사례',
    period: '치료기간: 16주',
  },
]

export default function CaseSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-14">
          <p className="text-gold font-medium tracking-widest text-sm mb-2 uppercase">
            Case Studies
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            진료 사례
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="text-gray-500 max-w-xl mx-auto">
            한울법무병원에서 치료받으신 환자분들의 대표적인 진료 사례입니다.
          </p>
        </div>

        {/* Cases Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {cases.map((c, i) => (
            <div
              key={i}
              className="flex flex-col md:flex-row bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Left color bar */}
              <div className="w-full md:w-2 h-2 md:h-auto bg-gradient-to-b from-gold to-navy" />

              <div className="p-6 flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs bg-navy text-white px-3 py-1 rounded-full font-medium">
                    {c.category}
                  </span>
                  <span className="text-xs text-gray-400">{c.period}</span>
                </div>
                <h3 className="text-lg font-bold text-navy mb-2">{c.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{c.description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-gray-400 mt-8">
          ※ 위 사례는 개인 정보 보호를 위해 재구성된 사례이며, 치료 결과는 개인에 따라 차이가 있을 수 있습니다.
        </p>
      </div>
    </section>
  )
}
