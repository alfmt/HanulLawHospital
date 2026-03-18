'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import 'swiper/css/effect-fade'

const slides = [
  {
    image: '/images/hero/hero-1.webp',
    bg: 'from-navy/80 to-navy/40',
    title: '정확한 진단,\n신뢰할 수 있는 치료',
    subtitle: '한울법무병원이 함께합니다',
  },
  {
    image: '/images/hero/hero-2.webp',
    bg: 'from-navy/80 to-navy/40',
    title: '전문의 협진 시스템으로\n빈틈없는 진료',
    subtitle: '각 분야 전문의가 함께 진료합니다',
  },
  {
    image: '/images/hero/hero-3.webp',
    bg: 'from-navy/80 to-navy/40',
    title: '대학병원급\n최첨단 의료장비 완비',
    subtitle: 'MRI · CT · 초음파 · 디지털 X-ray',
  },
  {
    image: '/images/hero/hero-4.webp',
    bg: 'from-navy/80 to-navy/40',
    title: '200평대 규모\n쾌적한 진료 환경',
    subtitle: '환자 중심의 편안한 공간',
  },
  {
    image: '/images/hero/hero-5.webp',
    bg: 'from-navy/80 to-navy/40',
    title: '프라이빗\nVIP 입원실 운영',
    subtitle: '안심하고 치료에 전념하실 수 있습니다',
  },
]

export default function HeroSlider() {
  return (
    <section id="about" className="relative">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="hero-swiper h-screen"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative h-screen">
              {/* Background */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${slide.bg}`} />

              {/* Content */}
              <div className="relative z-10 h-full flex items-center">
                <div className="max-w-7xl mx-auto px-4 w-full">
                  <p className="text-gold font-medium mb-4 tracking-widest text-sm uppercase">
                    Hanul Law Hospital
                  </p>
                  <h1 className="text-4xl md:text-6xl font-bold text-white whitespace-pre-line leading-tight mb-6">
                    {slide.title}
                  </h1>
                  <p className="text-white/80 text-lg md:text-xl mb-8">
                    {slide.subtitle}
                  </p>
                  <div className="flex gap-4">
                    <a
                      href="#contact"
                      className="bg-gold hover:bg-gold-dark text-white px-8 py-3 rounded font-medium transition-colors"
                    >
                      상담 예약
                    </a>
                    <a
                      href="#departments"
                      className="border border-white/50 hover:border-gold hover:text-gold text-white px-8 py-3 rounded font-medium transition-colors"
                    >
                      진료과목 안내
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
