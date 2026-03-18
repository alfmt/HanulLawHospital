'use client'

const reasons = [
  {
    number: '01',
    title: '전문의 협진 시스템',
    description: '내과·정형외과·정신건강의학과·영상의학과 전문의가 한 공간에서 협진하여 정확한 진단과 효과적인 치료를 제공합니다.',
    image: '/images/why/why-1.webp',
  },
  {
    number: '02',
    title: '최신 의료장비 도입',
    description: '대학병원급 MRI, CT, 초음파, 디지털 X-ray 등 최첨단 의료장비를 완비하여 정밀한 진단이 가능합니다.',
    image: '/images/why/why-2.webp',
  },
  {
    number: '03',
    title: '환자 중심 진료 환경',
    description: '200평대 규모의 쾌적한 진료 공간, VIP 입원실 운영, 원스톱 진료 시스템으로 환자의 편의를 최우선으로 합니다.',
    image: '/images/why/why-3.webp',
  },
]

export default function WhyUsSection() {
  return (
    <section className="py-20 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-14">
          <p className="text-gold font-medium tracking-widest text-sm mb-2 uppercase">
            Why Hanul
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            한울법무병원이 특별한 이유
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
        </div>

        {/* Reasons */}
        <div className="space-y-16">
          {reasons.map((reason, i) => (
            <div
              key={i}
              className={`flex flex-col ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } gap-8 md:gap-12 items-center`}
            >
              {/* Image */}
              <div className="w-full md:w-1/2">
                <div className="aspect-[16/10] rounded-lg overflow-hidden bg-white/5 relative">
                  <img
                    src={reason.image}
                    alt={reason.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-8xl font-bold text-white/5">{reason.number}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-5xl font-bold text-gold/30">{reason.number}</span>
                  <h3 className="text-2xl md:text-3xl font-bold">{reason.title}</h3>
                </div>
                <p className="text-white/70 leading-relaxed text-lg">
                  {reason.description}
                </p>
                <div className="mt-6 w-20 h-0.5 bg-gold/50" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
